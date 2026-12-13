import { readAllProducts, searchItem, createProduct, updateProduct, deleteProduct} from "./api.js"
import { renderProducts, showError } from "./utils/utils.js"

const productName = document.getElementById("productName")
const productPrice = document.getElementById("productPrice")
const addProduct = document.getElementById("addProduct")

const searchProductByName = document.getElementById("searchProductByName")
const searchBtn = document.getElementById("searchBtn")

const errorMessage = document.getElementById("errorMessage")

const productList = document.getElementById("productList")

//-------------------------------------------------------------
//ESSA VARIÁVEL É RESPONSÁVEL POR GUARDAR O ID DO NOSSO UPDATE
//-------------------------------------------------------------

let editingProductId = null 

//-------------------------------------------------------------
//ESSA VARIÁVEL É RESPONSÁVEL POR GUARDAR O FILTRO DA PESQUISA
//-------------------------------------------------------------

let isFiltered = false

//----------------------------------------------------------
//****************** BTNS ACTIONS ***********************
//----------------------------------------------------------

//INPUT PRODUCT PRICE
productPrice.oninput = () => {
    const value = productPrice.value.replace(/\D/g, "") / 100

    productPrice.value = value 
    ? value.toLocaleString("pt-BR", { 
        style: "currency", 
        currency: "BRL" }) 
    : ""
}

//BTN ADD PRODUCT
addProduct.onclick = async () => {
    const name = productName.value
    const price = Number(productPrice.value.replace(/\D/g, "")) / 100

    let success

    if(editingProductId === null) {
        success = await create(name, price)
    } else {
       success = await update(editingProductId, name, price)
    }

    if(success) {
        await showProducts()

        productName.value = ""
        productPrice.value = ""

        editingProductId = null
        addProduct.textContent = "Adicionar produto"

        productName.focus()
    }
}

//BTN SEARCH
searchBtn.onclick = async () => {
    if (isFiltered) {
        const success = await showProducts()

        if (success) {
            searchBtn.textContent = "Buscar"
            isFiltered = false
        }

        return
    }

    const searchedItem = searchProductByName.value.trim()

    if (!searchedItem) {
        return
    }

    const success = await search(searchedItem)

    if (success) {
        searchProductByName.value = ""
        searchBtn.textContent = "Mostrar todos os produtos"
        isFiltered = true
    }
}



//----------------------------------------------------------
//*********************** CRUD *****************************
//----------------------------------------------------------

//CREATE
async function create(pdtName, pdtPrice) {
    try {
        const newProduct  = await createProduct(pdtName, pdtPrice)
        console.log(newProduct)

        return true

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)
        // errorMessage.textContent = error.message

        return false
    }
}


//UPDATE
async function update(pdtcId, pdtName, pdtPrice) {
    try {
        const product = await updateProduct(pdtcId, pdtName, pdtPrice)
        console.log(product)

        return true

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)

        return false
    }
}

//DELETE
async function remove(pdtcId) {
    try {
        const id = await deleteProduct(pdtcId)
        console.log(id)

        return true

    } catch (error) {
        showError(errorMessage, error.message)

        return false
    }
}

//SEARCH
async function search(value) {
    try {
        const itens = await searchItem(value)

        if (itens.length === 0) {
            productList.textContent = "Nenhum produto encontrado"
        } else {
            renderProducts(itens, productList)
        }

        return true

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)

        return false
    }
}
//----------------------------------------------------------
//******** CRIA O CARD E RENDERIZA NA TELA *****************
//----------------------------------------------------------

export function createCardItem(item) {
    const container = document.createElement("li")
    container.classList.add("card")

    const id = document.createElement("span")
    id.textContent = `${item.id}`

    const name = document.createElement("span")
    name.textContent = `${item.name}`

    const price = document.createElement("span")
    price.textContent = `${Number(item.price).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })}`

    //----------------------------------------------------------
    //****************** BTN EDIT/ UPDATE ***********************
    //----------------------------------------------------------
    const btnEdit = document.createElement("button")
    btnEdit.type = "button"
    btnEdit.classList.add("btnEdit")
    btnEdit.textContent = "📝"

    btnEdit.onclick = () => {
        productName.value = item.name

        productPrice.value = item.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
        
        addProduct.textContent = "Salvar alterações"

        editingProductId = item.id
        
    }

    //----------------------------------------------------------
    //****************** BTN DELETE ***********************
    //----------------------------------------------------------
    const btnDelete = document.createElement("button")
    btnDelete.type = "button"
    btnDelete.classList.add("btnDelete")
    btnDelete.textContent = "❌"

    btnDelete.onclick = async () => {

        const success = await remove(item.id)

        if(success) {      
            await showProducts()
            productName.focus()
            
        } 
        
    }


    //----------------------------------------------------------
    //*********************** APPENDS **************************
    //----------------------------------------------------------
    container.append(
        id,
        name, 
        price,
        btnEdit,
        btnDelete
    )

    return container
}

async function showProducts() {
    try{
        const products = await readAllProducts()

        renderProducts(products, productList)

        return true

    } catch (error) {
        console.log(error.message)
        showError(errorMessage, error.message)
        // errorMessage.textContent = `Não foi possível carregar os produtos. ${error.message}`

        return false
    }
}

showProducts()