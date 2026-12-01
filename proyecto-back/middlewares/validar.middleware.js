function esTextoValido(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function hayErrores(errores) {
  return Object.keys(errores).length > 0;
}

// POST y PUT de tareas
function validarTarea(req, res, next) {
  const datos = req.body || {};
  const errores = {};

  if (!esTextoValido(datos.titulo)) {
    errores.titulo = 'El título es obligatorio';
  } else if (datos.titulo.length > 150) {
    errores.titulo = 'El título no puede pasar de 150 caracteres';
  }

  if (!esTextoValido(datos.descripcion)) {
    errores.descripcion = 'La descripción es obligatoria';
  } else if (datos.descripcion.length > 255) {
    errores.descripcion = 'La descripción no puede pasar de 255 caracteres';
  }

  if (datos.completada !== undefined && typeof datos.completada !== 'boolean') {
    errores.completada = 'Completada debe ser true o false';
  }
  if (req.method === 'PUT' && datos.completada === undefined) {
    errores.completada = 'Completada es obligatoria';
  }

  if (hayErrores(errores)) {
    return res.status(400).json({ errores: errores });
  }
  next();
}

// PATCH: solo revisa los campos que lleguen
function validarTareaParcial(req, res, next) {
  const datos = req.body || {};
  const errores = {};

  if (datos.titulo !== undefined) {
    if (!esTextoValido(datos.titulo)) {
      errores.titulo = 'El título no puede estar vacío';
    } else if (datos.titulo.length > 150) {
      errores.titulo = 'El título no puede pasar de 150 caracteres';
    }
  }

  if (datos.descripcion !== undefined) {
    if (!esTextoValido(datos.descripcion)) {
      errores.descripcion = 'La descripción no puede estar vacía';
    } else if (datos.descripcion.length > 255) {
      errores.descripcion = 'La descripción no puede pasar de 255 caracteres';
    }
  }

  if (datos.completada !== undefined && typeof datos.completada !== 'boolean') {
    errores.completada = 'Completada debe ser true o false';
  }

  if (datos.titulo === undefined && datos.descripcion === undefined && datos.completada === undefined) {
    errores.general = 'Envía al menos un campo para modificar';
  }

  if (hayErrores(errores)) {
    return res.status(400).json({ errores: errores });
  }
  next();
}

// Registro de usuarios
function validarRegistro(req, res, next) {
  const datos = req.body || {};
  const errores = {};
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!esTextoValido(datos.nombre)) {
    errores.nombre = 'El nombre es obligatorio';
  } else if (datos.nombre.length > 100) {
    errores.nombre = 'El nombre no puede pasar de 100 caracteres';
  }

  if (!esTextoValido(datos.email)) {
    errores.email = 'El email es obligatorio';
  } else if (!formatoEmail.test(datos.email)) {
    errores.email = 'El email no tiene un formato válido';
  }

  if (typeof datos.password !== 'string' || datos.password.length === 0) {
    errores.password = 'La contraseña es obligatoria';
  } else if (datos.password.length < 6) {
    errores.password = 'La contraseña debe tener mínimo 6 caracteres';
  }

  if (hayErrores(errores)) {
    return res.status(400).json({ errores: errores });
  }
  next();
}

// Login
function validarLogin(req, res, next) {
  const datos = req.body || {};
  const errores = {};

  if (!esTextoValido(datos.email)) {
    errores.email = 'El email es obligatorio';
  }
  if (typeof datos.password !== 'string' || datos.password.length === 0) {
    errores.password = 'La contraseña es obligatoria';
  }

  if (hayErrores(errores)) {
    return res.status(400).json({ errores: errores });
  }
  next();
}

module.exports = {
  validarTarea,
  validarTareaParcial,
  validarRegistro,
  validarLogin
};