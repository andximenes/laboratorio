//VALIDATE STRINGS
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

//CHECK IF IT'S A BOOLEAN VALUE
export function validateBoolean(value) {
  if (typeof value !== "boolean") {
    throw new Error("The value must be true or false");
  }

  return value;
}

//FINISHED MESSAGE
export function operationFinishedMessage() {
    console.log("operation finished")
}

//ERROR MESSAGE
export function errorMessage(error) {
    console.log(error.message)
}


