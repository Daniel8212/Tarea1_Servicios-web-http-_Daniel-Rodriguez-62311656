const express = require('express');
const router = express.Router();

const {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuarioCompleto,
  actualizarUsuarioParcial,
  eliminarUsuario
} = require('../controllers/usuarios.controller');

router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuarioPorId);
router.post('/', crearUsuario);
router.put('/:id', actualizarUsuarioCompleto);
router.patch('/:id', actualizarUsuarioParcial);
router.delete('/:id', eliminarUsuario);

module.exports = router;