const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3002;
app.use(cors());
app.use(express.json());

// Datos simulados (en memoria)
let categorias = [
  { id: 1, nombre: 'Electrónica' },
  { id: 2, nombre: 'Accesorios' },
  { id: 3, nombre: 'Hogar' }
];

// Ruta base
app.get('/', (req, res) => {
  res.send('categorias-service funcionando');
});

// GET - Obtener todas las categorías
app.get('/categorias', (req, res) => {
  res.json(categorias);
});

// GET - Obtener categoría por ID
app.get('/categorias/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const categoria = categorias.find(c => c.id === id);
  if (!categoria) {
    return res.status(404).json({ mensaje: 'Categoría no encontrada' });
  }
  res.json(categoria);
});

// POST - Crear una nueva categoría
app.post('/categorias', (req, res) => {
  const { nombre } = req.body;
  if (!nombre) {
    return res.status(400).json({ mensaje: 'El nombre de la categoría es requerido' });
  }

  const categoria = {
    // Generar nuevo ID basado en el último elemento, si existe, o empezar en 1
    id: categorias.length > 0 ? categorias[categorias.length - 1].id + 1 : 1,
    nombre: nombre
  };

  categorias.push(categoria);
  res.status(201).json(categoria);
});

// PUT - Actualizar categoría por ID
app.put('/categorias/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const categoriaIndex = categorias.findIndex(c => c.id === id);

  if (categoriaIndex === -1) {
    return res.status(404).json({ mensaje: 'Categoría no encontrada' });
  }

  const { nombre } = req.body;
  if (!nombre) {
    return res.status(400).json({ mensaje: 'El nombre es requerido para actualizar' });
  }

  categorias[categoriaIndex].nombre = nombre;
  res.json(categorias[categoriaIndex]);
});

// DELETE - Eliminar categoría por ID
app.delete('/categorias/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const categoriaIndex = categorias.findIndex(c => c.id === id);

  if (categoriaIndex === -1) {
    return res.status(404).json({ mensaje: 'Categoría no encontrada' });
  }

  categorias.splice(categoriaIndex, 1);
  res.json({ mensaje: 'Categoría eliminada' });
});

app.listen(3002, () => {
  console.log('categorias-service corriendo en http://localhost:3002');
  console.log(` http://localhost:${PORT}/categorias`);
});