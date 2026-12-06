import { validateString, validateBoolean } from "./utils/validations.js";

const testValues = [
    "Estudar javascript",
    " Estudar react ",
    "",
    " ",
    123,
    null,
    undefined,
    true,
    []
]

//string
// testValues.forEach((value) => {
//     try {
//         const result = validateString(value)
//         console.log(result)
//     } catch (error) {
//         console.log(error.message)
//     }
// })

//boolean
testValues.forEach((item) => {
    try {
        const value = validateBoolean(item)
        console.log(value)
    } catch (error) {
        console.log(error.message)
    }
})