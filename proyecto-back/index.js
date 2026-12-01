require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());          // autoriza al front
app.use(express.json());  // permite leer JSON en req.body

const tareasRoutes = require('./routes/tareas.routes');
const authRoutes = require('./routes/auth.routes');
app.use('/auth', authRoutes);
app.use('/tareas', tareasRoutes);

async function probar(req, res) {
  try {
    await db.query('SELECT 1');
    res.status(200).json({ mensaje: 'API y base de datos funcionando' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error de conexión' });
  }
}

app.get('/', probar);

function iniciar() {
  console.log('Servidor en http://localhost:' + process.env.PORT);
}

app.listen(process.env.PORT, iniciar);