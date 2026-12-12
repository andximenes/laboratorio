import { normalizeString, noramlizeNumber } from "./utils/utils.js"

const API_URL = "http://localhost:3000/products"

//CREATE
export async function createProduct(productName, productPrice) {
    const product = normalizeString(productName)
    const price = noramlizeNumber(productPrice)

    const newProduct = {
        name: product,
        price: price
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(newProduct)
    })

    if(!response.ok) {
        throw new Error("Error willing to try create the product")
    }

    return response.json()
}

//UPDATE
export async function updateProduct(productId, productName, productPrice) {
    const id = normalizeString(productId)
    const name = normalizeString(productName)
    const price = noramlizeNumber(productPrice)

    if (!id) {
        throw new Error("ID do produto inválido para atualização.");
    }

    const updatedProduct = {
        name,
        price
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedProduct)
    })

    if (!response.ok) {
        throw new Error(`Erro ao atualizar produto (status ${response.status}).`);
    }

    return response.json()
}

//DELETE
export async function deleteProduct(productId) {
    const id = normalizeString(productId)

    if(!id) {
        throw new Error("Invalid Id")
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    if(!response.ok) {
        throw new Error("Error willing to try deleted the task")
    }

    return response.json()
}

//READ
export async function readAllProducts() {
    const response = await fetch(API_URL)

    if (!response.ok) {
        throw new Error("Error fetching products")
    }

    return response.json()
}

//SEARCH
export async function searchItem(value) {
    const word = normalizeString(value).toLowerCase()
    
    const itens = await readAllProducts()

    if (!Array.isArray(itens)) {
        return []
    }

    return itens
    .filter((item) => {
        return typeof item.name === "string" 
        && normalizeString(item.name).toLowerCase().includes(word)
        
    })
    .map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price
    }))
}