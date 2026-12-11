import { readAllProducts, searchItem, createProduct} from "./api.js"
import { renderProducts, showError } from "./utils/utils.js"

const productName = document.getElementById("productName")
const productPrice = document.getElementById("productPrice")
const addProduct = document.getElementById("addProduct")

const searchProductByName = document.getElementById("searchProductByName")
const searchBtn = document.getElementById("searchBtn")

const errorMessage = document.getElementById("errorMessage")

const resultSearch = document.getElementById("resultSearch")

const productList = document.getElementById("productList")

//----------------------------------------------------------
//****************** BTNS ACTIONS ***********************
//----------------------------------------------------------

//INPUT PRODUCT PRICE
productPrice.oninput = () => {
    const value = productPrice.value.replace(/\D/g, "") / 100
    productPrice.value = value ? value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""
}

//BTN ADD PRODUCT
addProduct.onclick = () => {
    const name = productName.value
    const price = Number(productPrice.value.replace(/\D/g, "")) / 100

    create(name, price)

    productName.value = ""
    productPrice.value = ""
    productName.focus()
}

//BTN SEARCH
searchBtn.onclick = () => {
    const searchedItem = searchProductByName.value

    search(searchedItem)

    searchProductByName.value = ""
}

//----------------------------------------------------------
//*********************** CRUD *****************************
//----------------------------------------------------------

//CREATE
async function create(pdtName, pdtPrice) {
    try {
        const newProduct  = await createProduct(pdtName, pdtPrice)
        console.log(newProduct)

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)
        // errorMessage.textContent = error.message
    }
}


//SEARCH
async function search(value) {
    try {
        const itens = await searchItem(value)

        if(itens.length === 0) {
            resultSearch.textContent = "Nenhum produto encontrado"

        } else {
            renderProducts(itens, resultSearch)
        }
    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)
        // errorMessage.textContent = error.message
    }
}

//----------------------------------------------------------
//******** CRIA O CARD E RENDERIZA NA TELA *****************
//----------------------------------------------------------

export function createCardItem(item) {
    const container = document.createElement("li")
    const id = document.createElement("span")
    const name = document.createElement("span")
    const price = document.createElement("span")

    id.textContent = `id: ${item.id} - `
    name.textContent = `Name: ${item.name} - `
    price.textContent = `Price: ${Number(item.price).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })}`

    container.append(
        id,
        name, 
        price
    )

    return container
}

async function showProducts() {
    try{
        const products = await readAllProducts()

        renderProducts(products, productList)

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)
        // errorMessage.textContent = `Não foi possível carregar os produtos. ${error.message}`
    }
}

showProducts()