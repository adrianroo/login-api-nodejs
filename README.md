# OPTIMAK — Módulo de Login en Node.js

Ficha 3118499 
Aprendiz: Adrián Arias Ríos
Instructor: Eduer Pabon Morales

---

Módulo de inicio de sesión migrado a Node.js. Para que pueda levantarlo en su maquina, le explico todo paso a paso.

## ¿Qué hace este módulo?

Es una API REST de login conectada a la base de datos `optimak_db`. El usuario entra al formulario, digita sus credenciales, y el servidor consulta MySQL para verificar. Si todo cuadra responde con un JSON indicando que la autenticación fue exitosa y cuál es el rol. Si algo falla, devuelve el error correspondiente.

No hay sesiones ni tokens elaborados — solo lo necesario para demostrar el flujo completo: frontend - API - MySQL - respuesta.

---

## Lo que necesita tener instalado

- **Node.js LTS** — si no lo tiene instalado lo puede descargar de [nodejs.org](https://nodejs.org)
- **MySQL** corriendo localmente con la base de datos `optimak_db` ya creada

---

## Preparar la base de datos

Ejecute los dos en orden dentro de MySQL Workbench (o desde la terminal)


1. NE SCRIPT BD OPTIMAK CORREG 1.3.sql   (crea toda la estructura de la BD)
2. datos_tarea_login.sql                  (inserta los usuarios de prueba para este CU)


El segundo script crea los dos usuarios con sus contraseñas ya hasheadas con bcrypt, así que no hay que hacer nada más en la base de datos.

---

## Configurar y arrancar el proyecto

**1. Descargue o clone el repositorio**

**2. Cree el archivo `.env`**

En la raíz del proyecto hay un archivo de texto llamado `ejemplo de .env.txt`. dupliquelo, cambie los campos de credenciales por los de su base de datos en las partes de DB_USER= y DB_PASS= cuando haya cambiado las crendenciales guardelo en el mismo directorio llámelo con el nombre de `.env` y asegurese que no quede con formato .txt ni .example sino que cuando lo este guardando, en el formato escoja "todos los archivos":

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=su_contraseña_aqui
DB_NAME=optimak_db
PORT=3000
```

**3. Instale las dependencias**

En la terminal, dentro del directorio correcto:

```bash
npm install
```

**4. Arranque el servidor**

```bash
node index.js
```

Si la conexión a MySQL es correcta, en la terminal debe aparecer:

```
Servidor corriendo en http://localhost:3000
```

---

## Hacer la prueba

Abra el navegador en **http://localhost:3000** y pruebe con cualquiera de estos dos usuarios:

Para el rol de Administrador: Usuario: `admin_eduer` Contraseña: `admin123` 
Para el rol de Operario: Usuario: `operario_eduer` Contraseña: `admin123` 

También puede probar el endpoint directamente desde Postman haciendo un `POST` a `http://localhost:3000/api/login` con este body:

```json
{
  "usuario": "admin_eduer",
  "contrasena": "admin123"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Autenticación satisfactoria",
  "rol": "administrador"
}
```

**Respuesta si las credenciales no coinciden (401):**
```json
{
  "mensaje": "Error en la autenticación"
}
```

---
