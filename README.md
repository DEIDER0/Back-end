# API de Tareas (back-end)

API REST hecha con Node.js, Express y MySQL. Incluye registro, login con JWT y CRUD de tareas.

## Requisitos
- Node.js
- MySQL

## Cómo ejecutarla
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear la base de datos y las tablas ejecutando el archivo `database.sql` en MySQL.
3. Copiar `.env.example` como `.env` y llenar las claves (usuario y contraseña de MySQL, y un `JWT_SECRET`).
4. Iniciar el servidor:
   ```bash
   node index.js
   ```
5. La API queda en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Token | Descripción |
|---|---|---|---|
| POST | /auth/registro | No | Registrar usuario |
| POST | /auth/login | No | Iniciar sesión (devuelve el token) |
| GET | /tareas | No | Listar tareas |
| GET | /tareas/:id | No | Obtener una tarea |
| POST | /tareas | Sí | Crear tarea |
| PUT | /tareas/:id | Sí | Reemplazar tarea |
| PATCH | /tareas/:id | Sí | Modificar campos de una tarea |
| DELETE | /tareas/:id | Sí (admin) | Eliminar tarea |

El token se envía en el encabezado `Authorization: Bearer <token>`.

## Errores de validación
Si los datos llegan mal, responde 400 con un mensaje por campo:
```json
{ "errores": { "titulo": "El título es obligatorio" } }
```

## Pruebas
Importar `coleccion.postman.json` en Postman.
