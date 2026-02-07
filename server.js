const express = require('express');
const fs = require('fs').promises;
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000; 
const SECRET_KEY = 'tecmilenio_2026';

app.use(express.json());

async function obtenerTareas() {
    const data = await fs.readFile('tareas.json', 'utf8');
    return JSON.parse(data);
}

async function guardarTareas(tareas) {
    await fs.writeFile('tareas.json', JSON.stringify(tareas, null, 2));
}

const autenticarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).send('Acceso denegado');

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).send('Token inválido');
        req.user = user;
        next();
    });
};

app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const data = await fs.readFile('usuarios.json', 'utf8');
    const usuarios = JSON.parse(data);
    
    const hashedPw = await bcrypt.hash(password, 10);
    usuarios.push({ username, password: hashedPw });
    
    await fs.writeFile('usuarios.json', JSON.stringify(usuarios, null, 2));
    res.status(201).send('Usuario registrado');
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const data = await fs.readFile('usuarios.json', 'utf8');
    const usuarios = JSON.parse(data);
    const usuario = usuarios.find(u => u.username === username);

    if (usuario && await bcrypt.compare(password, usuario.password)) {
        const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(401).send('Credenciales incorrectas');
    }
});

app.get('/tareas', autenticarToken, async (req, res) => {
    const tareas = await obtenerTareas();
    res.json(tareas);
});

app.post('/tareas', autenticarToken, async (req, res) => {
    const tareas = await obtenerTareas();
    const nuevaTarea = { id: Date.now(), ...req.body };
    tareas.push(nuevaTarea);
    await guardarTareas(tareas);
    res.status(201).send('Tarea creada');
});

app.put('/tareas/:id', autenticarToken, async (req, res) => {
    let tareas = await obtenerTareas();
    const idx = tareas.findIndex(t => t.id == req.params.id);
    if (idx !== -1) {
        tareas[idx] = { ...tareas[idx], ...req.body };
        await guardarTareas(tareas);
        res.send('Tarea actualizada');
    } else res.status(404).send('No encontrada');
});

app.delete('/tareas/:id', autenticarToken, async (req, res) => {
    let tareas = await obtenerTareas();
    const filtradas = tareas.filter(t => t.id != req.params.id);
    await guardarTareas(filtradas);
    res.send('Tarea eliminada');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Error interno en el servidor');
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));