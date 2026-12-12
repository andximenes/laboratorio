import { createCardItem } from "../main.js"

export function normalizeString(value) {
    if(typeof value !== "string") {
        throw new Error("The type of is not a string")
    }

    const inputValue = value.trim()
    
    if(inputValue === "") {
        
        throw new Error("the input value cannot be empty")
    }

    return inputValue
}

export function noramlizeNumber(value) {
    if(typeof value !== "number") {
        throw new Error("The value is not a Number")
    }

    if(value <= 0 || value === "") {
        throw new Error("The value cannot be empty or less than zero")
    }

    const num = value

    return num
}

export function renderProducts(pdcts, pdctList){
    pdctList.replaceChildren()

    pdcts.forEach((product) => {
        const card = createCardItem(product)
        pdctList.append(card)
    })
}

export function showError(txtContent, message) {
    const errorMessage = txtContent
    let msg = message

    errorMessage.textContent = msg

    clearTimeout(msg)

    msg = setTimeout(() => {
        errorMessage.textContent = ""
    }, 2000)
}