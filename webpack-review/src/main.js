import "./styles.css"
import { sum, subtract, multiply, divide } from "./math.js"

console.log(sum(10, 5))
console.log(subtract(10, 5))
console.log(multiply(10, 5))
console.log(divide(10, 5))

const developer = {
    name: "André",
    language: "JavaScript"
}

const showDeveloper = ({ name, language }) => {
    return `${name} está estudando ${language}`
}

console.log(showDeveloper(developer))