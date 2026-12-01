const express = require('express');
const db = require('../db');
const verificarToken = require('../middlewares/auth.middleware');
const esAdmin = require('../middlewares/rol.middleware');
const { validarTarea, validarTareaParcial } = require('../middlewares/validar.middleware');

const router = express.Router();

// GET: todas las tareas
async function listar(req, res) {
  const [filas] = await db.query('SELECT * FROM tareas');
  res.status(200).json(filas);
}

// GET por id
async function obtener(req, res) {
  const [filas] = await db.query('SELECT * FROM tareas WHERE id = ?', [req.params.id]);

  if (filas.length === 0) {
    return res.status(404).json({ mensaje: 'Tarea no encontrada' });
  }
  res.status(200).json(filas[0]);
}

// POST: crear
async function crear(req, res) {
  const datos = req.body || {};
  const completada = datos.completada || false;

  const [resultado] = await db.query(
    'INSERT INTO tareas (titulo, descripcion, completada) VALUES (?, ?, ?)',
    [datos.titulo, datos.descripcion, completada]
  );

  res.status(201).json({
    id: resultado.insertId,
    titulo: datos.titulo,
    descripcion: datos.descripcion,
    completada: completada
  });
}

// PUT: reemplazar todos los campos
async function reemplazar(req, res) {
  const datos = req.body || {};

  const [resultado] = await db.query(
    'UPDATE tareas SET titulo = ?, descripcion = ?, completada = ? WHERE id = ?',
    [datos.titulo, datos.descripcion, datos.completada, req.params.id]
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ mensaje: 'Tarea no encontrada' });
  }
  res.status(200).json({ mensaje: 'Tarea actualizada' });
}

// PATCH: cambiar solo algunos campos
async function modificar(req, res) {
  const datos = req.body || {};
  const [filas] = await db.query('SELECT * FROM tareas WHERE id = ?', [req.params.id]);

  if (filas.length === 0) {
    return res.status(404).json({ mensaje: 'Tarea no encontrada' });
  }

  const tarea = filas[0];

  if (datos.titulo !== undefined) {
    tarea.titulo = datos.titulo;
  }
  if (datos.descripcion !== undefined) {
    tarea.descripcion = datos.descripcion;
  }
  if (datos.completada !== undefined) {
    tarea.completada = datos.completada;
  }

  await db.query(
    'UPDATE tareas SET titulo = ?, descripcion = ?, completada = ? WHERE id = ?',
    [tarea.titulo, tarea.descripcion, tarea.completada, req.params.id]
  );
  res.status(200).json(tarea);
}

// DELETE
async function eliminar(req, res) {
  const [resultado] = await db.query('DELETE FROM tareas WHERE id = ?', [req.params.id]);

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ mensaje: 'Tarea no encontrada' });
  }
  res.status(204).send();
}

router.get('/', listar);
router.get('/:id', obtener);
router.post('/', verificarToken, validarTarea, crear);
router.put('/:id', verificarToken, validarTarea, reemplazar);
router.patch('/:id', verificarToken, validarTareaParcial, modificar);
router.delete('/:id', verificarToken, esAdmin, eliminar);

module.exports = router;