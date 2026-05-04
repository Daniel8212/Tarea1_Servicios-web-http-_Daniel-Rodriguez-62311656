const express = require('express');
const app = express();
const usuariosRoutes = require('./routes/usuarios.routes');

const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de prueba para métodos HTTP en Node.js y Express',
    endpoints: {
      listar: 'GET /api/usuarios',
      obtenerUno: 'GET /api/usuarios/:id',
      crear: 'POST /api/usuarios',
      actualizarCompleto: 'PUT /api/usuarios/:id',
      actualizarParcial: 'PATCH /api/usuarios/:id',
      eliminar: 'DELETE /api/usuarios/:id'
    }
  });
});

app.use('/api/usuarios', usuariosRoutes);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});