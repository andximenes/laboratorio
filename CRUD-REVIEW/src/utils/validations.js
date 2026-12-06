export function validateString(value) {
    if(typeof value !== "string") {
        throw new Error("The value must be type of string")
    }

    const valueFormatted = value.trim()

    if(valueFormatted === "") {
        throw new Error("the value cannot be empty")
    }

    return valueFormatted
}

export function validateBoolean(value) {
    if(typeof value !== "boolean") {
        throw new Error("The value must be a boolean")
    }

    return value
}