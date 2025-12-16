# Microservicios - Catálogo de Productos

## Servicios Disponibles

### 1. Products Service
- **Puerto:** 3001
- **Rutas:**
  - `GET /productos` - Obtener todos los productos
  - `GET /productos/:id` - Obtener producto por ID
  - `POST /productos` - Crear nuevo producto
  - `PUT /productos/:id` - Actualizar producto
  - `DELETE /productos/:id` - Eliminar producto

### 2. Categories Service
- **Puerto:** 3002
- **Rutas:**
  - `GET /categorias` - Obtener todas las categorías
  - `GET /categorias/:id` - Obtener categoría por ID
  - `POST /categorias` - Crear nueva categoría
  - `PUT /categorias/:id` - Actualizar categoría
  - `DELETE /categorias/:id` - Eliminar categoría

## Instalación y Ejecución

1. Instalar dependencias en cada servicio:
```bash
cd products-service
npm install

cd ../categories-service
npm install