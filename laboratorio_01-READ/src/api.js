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
        return typeof item.name === "string" && normalizeString(item.name).toLowerCase().includes(word)
        
    })
    .map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price
    }))
}