// profe acá están las rutas del login con toda la lógica de autenticación
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../db/conexion');

router.post('/login', async (req, res) => {
    const { usuario, contrasena } = req.body;

    // si no llegaron los dos campos, de una mando el error
    if (!usuario || !contrasena) {
        return res.status(401).json({ mensaje: 'Error en la autenticación' });
    }

    try {
        let hashGuardado;
        let rol;

        if (usuario === 'admin_eduer') {
            // profe si el usuario es admin_eduer lo busco en la tabla ADMINISTRADOR
            // el nombre de usuario no está en la tabla, está hardcodeado acá
            const [filas] = await pool.query(
                'SELECT HashContrasena FROM ADMINISTRADOR LIMIT 1'
            );
            if (filas.length === 0) {
                return res.status(401).json({ mensaje: 'Error en la autenticación' });
            }
            hashGuardado = filas[0].HashContrasena;
            rol = 'administrador';

        } else {
            // profe si no es admin, lo busco en EMPLEADO_OPERATIVO por el correo
            // el correo sigue el patrón usuario@optimak.com
            const correo = `${usuario}@optimak.com`;
            const [filas] = await pool.query(
                'SELECT HashContrasena, Cargo_rol FROM EMPLEADO_OPERATIVO WHERE Correo = ? AND Activo = 1',
                [correo]
            );
            if (filas.length === 0) {
                return res.status(401).json({ mensaje: 'Error en la autenticación' });
            }
            hashGuardado = filas[0].HashContrasena;
            rol = filas[0].Cargo_rol;
        }

        // acá comparo lo que mandó el usuario con el hash que tengo en la base de datos
        const coincide = await bcrypt.compare(contrasena, hashGuardado);

        // si no coincide le mando el error 401
        if (!coincide) {
            return res.status(401).json({ mensaje: 'Error en la autenticación' });
        }

        return res.status(200).json({ mensaje: 'Autenticación satisfactoria', rol });

    } catch (error) {
        // profe si algo falla por el lado de la base de datos también mando el 401
        console.error('Error en el login:', error.message);
        return res.status(401).json({ mensaje: 'Error en la autenticación' });
    }
});

module.exports = router;
