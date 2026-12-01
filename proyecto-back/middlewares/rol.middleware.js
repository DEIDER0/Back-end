function esAdmin(req, res, next) {
  // req.usuario lo dejó verificarToken
  if (req.usuario.rol !== 'admin') {
    return res.status(403).json({ mensaje: 'Solo un administrador puede hacer esto' });
  }
  next();
}

module.exports = esAdmin;