import express from "express"
import { engine } from "express-handlebars"
import { Server } from "socket.io"
import http from "http"

import mongoose from "mongoose";

mongoose.connect("mongodb+srv://mariano:1234@cluster0.gpyi1xr.mongodb.net/ecommerce")
    .then(() => console.log("Mongo conectado"))
    .catch(err => console.log(err));

import productsRouter from "./routes/products.router.js"
import cartsRouter from "./routes/carts.router.js"
import viewsRouter from "./routes/views.router.js"

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("./src/public"))

app.engine("handlebars", engine())
app.set("view engine", "handlebars")
app.set("views", "./src/views")

app.use("/api/products", productsRouter)
app.use("/api/carts", cartsRouter)
app.use("/", viewsRouter)

server.listen(8080, () => {
    console.log("Servidor activo en 8080")
})

import ProductManager from "./managers/ProductManager.js"

const manager = new ProductManager("./src/data/products.json")

io.on("connection", async socket => {

    console.log("cliente conectado")

    socket.emit("updateProducts", await manager.getAll())

    socket.on("createProduct", async data => {

        await manager.add(data)

        io.emit("updateProducts", await manager.getAll())
    })

    socket.on("deleteProduct", async id => {

        await manager.delete(id)

        io.emit("updateProducts", await manager.getAll())
    })
})