//FOR STRINGS
export function validateString(value) {
    if(typeof value !== "string") {
        throw new Error("The value is not a string")
    }

    const validateValue = value.trim()

    if(validateValue === "") {
        throw new Error("This field is not be empty")
    }

    return validateValue
}


//MESSAGE FINISHED
export function operationFinished() {
    console.log("operation finished")
}
