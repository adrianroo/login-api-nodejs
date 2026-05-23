-- Script de datos para la tarea de inicio de sesión
-- Ejecutar sobre optimak_db DESPUÉS de haber corrido el script principal de la BD
-- Este script inserta solo lo necesario para que funcione el módulo de login

USE `optimak_db`;

-- La empresa es necesaria porque ADMINISTRADOR y EMPLEADO_OPERATIVO dependen de ella
INSERT INTO `EMPRESA` (`NIT`, `Nombre`, `Direccion`, `Ciudad`)
VALUES ('9018271085', 'MAKAIROS 91 SAS', 'Calle Principal 123', 'Rionegro')
ON DUPLICATE KEY UPDATE `Nombre` = VALUES(`Nombre`);

-- El módulo operativo es necesario porque EMPLEADO_OPERATIVO tiene FK obligatoria hacia él
INSERT INTO `MODULO_OPERATIVO` (`idMODULO_OPERATIVO`, `EMPRESA_NIT`)
VALUES ('M1', '9018271085')
ON DUPLICATE KEY UPDATE `EMPRESA_NIT` = VALUES(`EMPRESA_NIT`);

-- Usuario administrador (rol: administrador)
-- Usuario: admin_eduer / Contraseña: admin123
INSERT INTO `ADMINISTRADOR` (`Nombre`, `Departamento`, `HashContrasena`, `EMPRESA_NIT`)
VALUES (
    'Administrador Eduer',
    'Administración',
    '$2b$10$kmEJmFRvWYWT01Ii.dlS4urMaGPJLkeaQMxqkxuAGqJ49XMw78yVS',
    '9018271085'
)
ON DUPLICATE KEY UPDATE `Nombre` = VALUES(`Nombre`);

-- Usuario operario (rol: operario)
-- Usuario: operario_eduer / Contraseña: admin123
INSERT INTO `EMPLEADO_OPERATIVO` (
    `Numero_cedula`,
    `Nombre`,
    `Edad`,
    `Sexo`,
    `Cargo_rol`,
    `Correo`,
    `HashContrasena`,
    `Activo`,
    `MODULO_OPERATIVO_idMODULO_OPERATIVO`,
    `MODULO_OPERATIVO_EMPRESA_NIT`
)
VALUES (
    '1000000001',
    'Operario Eduer',
    25,
    'M',
    'operario',
    'operario_eduer@optimak.com',
    '$2b$10$y7/OXZseftp3fMRH6QLRdO0Uy502UaujyFCQD57VjH5Q0uv2AWKIi',
    1,
    'M1',
    '9018271085'
)
ON DUPLICATE KEY UPDATE `Nombre` = VALUES(`Nombre`);
