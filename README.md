# API de Gestión de Tareas

## Descripción del Proyecto

Esta es una API RESTful desarrollada en Node.js con Express para la gestión de tareas y usuarios. El proyecto implementa un sistema completo de autenticación con JWT (JSON Web Tokens) y operaciones CRUD (Create, Read, Update, Delete) para la gestión de tareas.

![API de Tareas](images/Operaciones%20CRUD.png)

## Estructura del Proyecto

```
api-tareas/
├── images/
│   ├── Implementación de Sesiones.png
│   ├── Inicializacion del Servidor.png
│   ├── Manejo de Datos.png
│   ├── Manejo de Errores.png
│   ├── Operaciones CRUD.png
│   └── Validación de Seguridad.png
├── tareas.json
├── usuarios.json
├── package.json
└── server.js
```

## Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución JavaScript
- **Express**: Framework web minimalista para Node.js
- **bcryptjs**: Biblioteca para encriptación de contraseñas
- **jsonwebtoken**: Implementación de JWT para autenticación
- **fs (File System)**: Módulo nativo de Node.js para manejo de archivos

![Seguridad](images/Validaci%C3%B3n%20de%20Seguridad.png)

## Instalación

1. Clonar o descargar el proyecto
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor:
   ```bash
   node server.js
   ```

El servidor se ejecutará en `http://localhost:3000`

![Servidor](images/Inicializacion%20del%20Servidor.png)

## Endpoints de la API

### Autenticación

#### Registro de Usuario
- **Endpoint**: `POST /register`
- **Descripción**: Registra un nuevo usuario en el sistema
- **Cuerpo de la solicitud**:
  ```json
  {
    "username": "nombre_usuario",
    "password": "contraseña_segura"
  }
  ```
- **Respuesta**: `201 Created` - Usuario registrado exitosamente

#### Inicio de Sesión
- **Endpoint**: `POST /login`
- **Descripción**: Autentica al usuario y devuelve un token JWT
- **Cuerpo de la solicitud**:
  ```json
  {
    "username": "nombre_usuario",
    "password": "contraseña"
  }
  ```
- **Respuesta**: 
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
- **Error**: `401 Unauthorized` - Credenciales incorrectas

![Sesiones](images/Implementaci%C3%B3n%20de%20Sesiones.png)

### Gestión de Tareas (Requiere Autenticación)

Todas las tareas requieren el header de autorización con el token JWT:
```
Authorization: Bearer <token>
```

#### Obtener Todas las Tareas
- **Endpoint**: `GET /tareas`
- **Descripción**: Retorna todas las tareas del usuario autenticado
- **Respuesta**: Array de objetos tarea en formato JSON

#### Crear Nueva Tarea
- **Endpoint**: `POST /tareas`
- **Descripción**: Crea una nueva tarea
- **Cuerpo de la solicitud**:
  ```json
  {
    "titulo": "Título de la tarea",
    "descripcion": "Descripción detallada"
  }
  ```
- **Respuesta**: `201 Created` - Tarea creada exitosamente

#### Actualizar Tarea
- **Endpoint**: `PUT /tareas/:id`
- **Descripción**: Actualiza una tarea existente
- **Parámetro**: `id` - ID de la tarea a actualizar
- **Cuerpo de la solicitud**: Campos a actualizar
- **Respuesta**: Tarea actualizada exitosamente
- **Error**: `404 Not Found` - Tarea no encontrada

#### Eliminar Tarea
- **Endpoint**: `DELETE /tareas/:id`
- **Descripción**: Elimina una tarea existente
- **Parámetro**: `id` - ID de la tarea a eliminar
- **Respuesta**: Tarea eliminada exitosamente

![CRUD](images/Operaciones%20CRUD.png)

## Estructura de Datos

### Usuario
```json
{
  "username": "nombre_usuario",
  "password": "$2b$10$hash_encriptado..."
}
```

### Tarea
```json
{
  "id": 1770442615954,
  "titulo": "Tarea 1",
  "descripcion": "Explicación de asincronía"
}
```

![Datos](images/Manejo%20de%20Datos.png)

## Características de Seguridad

- **Encriptación de Contraseñas**: Utiliza bcrypt con salt de 10 rounds
- **Autenticación JWT**: Tokens con vencimiento de 1 hora
- **Validación de Tokens**: Verificación en cada solicitud protegida
- **Manejo de Errores**: Middleware global para excepciones

![Seguridad](images/Validaci%C3%B3n%20de%20Seguridad.png)

## Manejo de Errores

- `401 Unauthorized`: Acceso denegado o token no proporcionado
- `403 Forbidden`: Token inválido o expirado
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error interno del servidor

![Errores](images/Manejo%20de%20Errores.png)

## Imágenes de Documentación

El proyecto incluye diagramas y documentación visual en la carpeta `images/`:

| Imagen | Descripción |
|--------|-------------|
| **Inicializacion del Servidor.png** | Configuración y arranque del servidor Express |
| **Implementación de Sesiones.png** | Flujo de autenticación y manejo de sesiones JWT |
| **Manejo de Datos.png** | Operaciones de lectura y escritura en archivos JSON |
| **Manejo de Errores.png** | Estrategias de manejo de excepciones |
| **Operaciones CRUD.png** | Diagrama de las operaciones Create, Read, Update, Delete |
| **Validación de Seguridad.png** | Medidas de seguridad implementadas |

## Configuración

El servidor utiliza las siguientes constantes configurables en [`server.js`](server.js):

- **Puerto**: `3000` (variable `PORT`)
- **Clave Secreta JWT**: `tecmilenio_2026` (variable `SECRET_KEY`)

![Servidor](images/Inicializacion%20del%20Servidor.png)

## Ejemplo de Uso con cURL

### Registrar usuario:
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"uriel","password":"123456"}'
```

### Iniciar sesión:
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"uriel","password":"123456"}'
```

### Obtener tareas (con token):
```bash
curl -X GET http://localhost:3000/tareas \
  -H "Authorization: Bearer <tu_token>"
```

### Crear tarea:
```bash
curl -X POST http://localhost:3000/tareas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu_token>" \
  -d '{"titulo":"Nueva Tarea","descripcion":"Descripción"}'
```

## Autor

Proyecto desarrollado como parte de la actividad académica.

## Licencia

ISC
