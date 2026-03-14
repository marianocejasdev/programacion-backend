const socket = io()

const form = document.getElementById("productForm")
const list = document.getElementById("productList")

form.addEventListener("submit", e => {
    e.preventDefault()

    const data = Object.fromEntries(new FormData(form))

    socket.emit("createProduct", data)
})

function deleteProduct(id) {
    socket.emit("deleteProduct", id)
}

socket.on("updateProducts", products => {

    list.innerHTML = ""

    products.forEach(p => {

        list.innerHTML += `
      <li>
        ${p.title} - $${p.price}
        <button onclick="deleteProduct(${p.id})">Eliminar</button>
      </li>
    `
    })
})