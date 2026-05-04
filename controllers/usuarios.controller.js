const usuarios = require('../data/usuarios');

const obtenerUsuarios = (req, res) => {
  res.status(200).json(usuarios);
};

const obtenerUsuarioPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  res.status(200).json(usuario);
};

const crearUsuario = (req, res) => {
  const { nombre, correo, edad } = req.body;

  if (!nombre || !correo || !edad) {
    return res.status(400).json({
      mensaje: 'Todos los campos son obligatorios: nombre, correo y edad'
    });
  }

  const nuevoUsuario = {
    id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
    nombre,
    correo,
    edad
  };

  usuarios.push(nuevoUsuario);

  res.status(201).json({
    mensaje: 'Usuario creado correctamente',
    usuario: nuevoUsuario
  });
};

const actualizarUsuarioCompleto = (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, correo, edad } = req.body;

  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  if (!nombre || !correo || !edad) {
    return res.status(400).json({
      mensaje: 'Para PUT debes enviar todos los campos: nombre, correo y edad'
    });
  }

  usuarios[indice] = { id, nombre, correo, edad };

  res.status(200).json({
    mensaje: 'Usuario actualizado completamente',
    usuario: usuarios[indice]
  });
};

const actualizarUsuarioParcial = (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  const { nombre, correo, edad } = req.body;

  if (nombre !== undefined) usuario.nombre = nombre;
  if (correo !== undefined) usuario.correo = correo;
  if (edad !== undefined) usuario.edad = edad;

  res.status(200).json({
    mensaje: 'Usuario actualizado parcialmente',
    usuario
  });
};

const eliminarUsuario = (req, res) => {
  const id = parseInt(req.params.id);
  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  const usuarioEliminado = usuarios.splice(indice, 1);

  res.status(200).json({
    mensaje: 'Usuario eliminado correctamente',
    usuario: usuarioEliminado[0]
  });
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuarioCompleto,
  actualizarUsuarioParcial,
  eliminarUsuario
};