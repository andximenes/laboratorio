"use strict"

// fetch("http://localhost:3000/products")
// .then((response) => {
//     return response.json()
// })
// .then((data) => {
//     console.log(data)
// })

//usando async/await

async function fetchProducts() {
    const response = await fetch("http://localhost:3000/products")
    const data = await response.json()

    console.log(data)
}

// fetchProducts()

async function fetchProductsById(id) {
    const res = await fetch(`http://localhost:3000/products/${id}`)
    const data = await res.json()
    console.log(data)
}

// fetchProductsById("1")

const ProductName = document.getElementById("name")
const ProductPrice = document.getElementById("price")
const form = document.querySelector("form")

form.onsubmit = async (event) => {
    event.preventDefault()
    
    await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: new Date().getTime().toString(),
            name: ProductName.value,
            price: ProductPrice.value
        })
    })

    await fetchProducts()
}

