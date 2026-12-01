require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { validarRegistro, validarLogin } = require('../middlewares/validar.middleware');

const router = express.Router();

// POST /auth/registro
async function registrar(req, res) {
  const datos = req.body || {};

  const [existe] = await db.query('SELECT id FROM usuarios WHERE email = ?', [datos.email]);
  if (existe.length > 0) {
    return res.status(400).json({ errores: { email: 'Ese email ya está registrado' } });
  }

  // cifra la contraseña (10 = nivel de seguridad)
  const passwordCifrada = await bcrypt.hash(datos.password, 10);

  const [resultado] = await db.query(
    'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
    [datos.nombre, datos.email, passwordCifrada]
  );

  res.status(201).json({
    id: resultado.insertId,
    nombre: datos.nombre,
    email: datos.email
  });
}

// POST /auth/login
async function iniciarSesion(req, res) {
  const datos = req.body || {};

  const [filas] = await db.query('SELECT * FROM usuarios WHERE email = ?', [datos.email]);
  if (filas.length === 0) {
    return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
  }

  const usuario = filas[0];

  // compara la contraseña escrita con la cifrada
  const coincide = await bcrypt.compare(datos.password, usuario.password);
  if (!coincide) {
    return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
  }

  // crea el token con el id y el rol, válido por 2 horas
  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.status(200).json({ token: token });
}

router.post('/registro', validarRegistro, registrar);
router.post('/login', validarLogin, iniciarSesion);

module.exports = router;