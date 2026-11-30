const title = "Estudar JavaScript"

function validateTitle(title) {
    if(typeof title !== "string") {
        throw new Error("O título deve ser uma string")
    }
    
    const formattedTitle = title.trim()

    if(formattedTitle === "") {
        throw new Error("O título não pode estar vazio")
    }

    return formattedTitle
}


try {
    console.log(validateTitle(title))
} catch (error) {
    console.log(error.message)
}

