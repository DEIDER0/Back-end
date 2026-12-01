require('dotenv').config();
const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
  const encabezado = req.headers['authorization'];

  // debe llegar como: Bearer eyJhbGciOi...
  if (!encabezado) {
    return res.status(401).json({ mensaje: 'Token requerido' });
  }

  const partes = encabezado.split(' ');
  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({ mensaje: 'Formato de token inválido' });
  }

  try {
    const datos = jwt.verify(partes[1], process.env.JWT_SECRET);
    req.usuario = datos;   // queda disponible en las rutas
    next();                // deja pasar a la ruta
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token inválido o vencido' });
  }
}

module.exports = verificarToken;