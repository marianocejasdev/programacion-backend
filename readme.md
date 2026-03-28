# 🛒 API de Productos y Carritos

Backend de una aplicación e-commerce desarrollado con Node.js, Express, MongoDB y Handlebars. Permite la gestión de productos y carritos de compra, con soporte de WebSockets para actualización en tiempo real.

---

## 🚀 Instalación y ejecución

npm install  
node src/app.js  

El servidor se ejecuta en:  
http://localhost:8080  

---

## 🧩 Tecnologías utilizadas

- Node.js  
- Express  
- MongoDB + Mongoose  
- Handlebars  
- Socket.io  

---

## 📦 Endpoints principales

### 🔹 Productos

Base URL: /api/products

- GET / → Obtener productos con paginación, filtros y orden  
- GET /:pid → Obtener un producto por ID  
- POST / → Crear un nuevo producto  
- PUT /:pid → Actualizar un producto  
- DELETE /:pid → Eliminar un producto  

### 🔍 Query params disponibles

- limit → cantidad de resultados (default: 10)  
- page → número de página (default: 1)  
- sort → asc / desc (orden por precio)  
- query → filtrar por categoría o disponibilidad  

---

### 🛒 Carritos

Base URL: /api/carts

- POST / → Crear un carrito  
- GET /:cid → Obtener carrito con productos (populate)  
- POST /:cid/product/:pid → Agregar producto al carrito  
- PUT /:cid → Reemplazar productos del carrito  
- PUT /:cid/products/:pid → Actualizar cantidad  
- DELETE /:cid/products/:pid → Eliminar producto del carrito  
- DELETE /:cid → Vaciar carrito  

---

## 🧠 Persistencia

Se utiliza MongoDB como sistema de persistencia mediante Mongoose.

---

## 🌐 Vistas (Handlebars)

- / → Lista de productos  
- /realtimeproducts → Productos en tiempo real (WebSockets)  

---

## ⚡ WebSockets

Se implementa Socket.io para actualizar automáticamente la vista /realtimeproducts al:

- Crear productos  
- Eliminar productos  

---

## 📁 Estructura del proyecto

src/  
 ├── app.js  
 ├── routes/  
 ├── models/  
 ├── views/  
 └── public/  

---

## ✅ Estado del proyecto

✔ CRUD completo de productos  
✔ CRUD de carritos  
✔ Paginación, filtros y ordenamiento  
✔ Persistencia en MongoDB  
✔ Populate en carrito  
✔ WebSockets en tiempo real  

---

## 📌 Notas

- No se incluye la carpeta node_modules  
- El proyecto puede probarse con curl o cualquier cliente HTTP  