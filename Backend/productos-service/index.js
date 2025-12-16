const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Productos iniciales (en memoria)
let productos = [
  { id: 1, nombre: 'Laptop', precio: 1200, categoria: 'Electrónica' },
  { id: 2, nombre: 'Mouse', precio: 25, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado', precio: 50, categoria: 'Accesorios' }
];

// GET - Ruta base para verificar
app.get('/', (req, res) => {
  res.send('products-service funcionando - Microservicio de Productos');
});

// GET - Todos los productos
app.get('/productos', (req, res) => {
  console.log('GET /productos - Productos enviados:', productos);
  res.json(productos);
});

// GET - Producto por ID
app.get('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json(producto);
});

// POST - Crear producto
app.post('/productos', (req, res) => {
  console.log('POST /productos - Datos recibidos:', req.body);
  const { nombre, precio, categoria } = req.body;
  
  if (!nombre || !precio || !categoria) {
    return res.status(400).json({ 
      mensaje: 'Datos incompletos',
      requeridos: ['nombre', 'precio', 'categoria'] 
    });
  }

  const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
  const nuevoProducto = {
    id: nuevoId,
    nombre,
    precio: Number(precio),
    categoria
  };

  productos.push(nuevoProducto);
  console.log('Producto creado:', nuevoProducto);
  res.status(201).json(nuevoProducto);
});

// PUT - Actualizar producto por ID (CORREGIDO - tenía falta de /)
app.put('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productoIndex = productos.findIndex(p => p.id === id);

  if (productoIndex === -1) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }

  const { nombre, precio, categoria } = req.body;
  
  if (!nombre || !precio || !categoria) {
    return res.status(400).json({ 
      mensaje: 'Todos los campos son requeridos para actualizar' 
    });
  }

  productos[productoIndex] = { 
    id, 
    nombre, 
    precio: Number(precio), 
    categoria 
  };
  
  console.log('Producto actualizado:', productos[productoIndex]);
  res.json(productos[productoIndex]);
});

// DELETE - Eliminar producto por ID
app.delete('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productoIndex = productos.findIndex(p => p.id === id);

  if (productoIndex === -1) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }

  const productoEliminado = productos[productoIndex];
  productos.splice(productoIndex, 1);
  
  console.log('Producto eliminado:', productoEliminado);
  res.json({ 
    mensaje: 'Producto eliminado correctamente',
    producto: productoEliminado 
  });
});

// Middleware para manejar rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ 
    mensaje: 'Ruta no encontrada',
    rutas_disponibles: [
      'GET /',
      'GET /productos',
      'GET /productos/:id',
      'POST /productos',
      'PUT /productos/:id',
      'DELETE /productos/:id'
    ]
  });
});

app.listen(PORT, () => {

  console.log('🚀 products-service INICIADO');
  console.log(`   • http://localhost:${PORT}/`);
  console.log(`   • http://localhost:${PORT}/productos`);
});