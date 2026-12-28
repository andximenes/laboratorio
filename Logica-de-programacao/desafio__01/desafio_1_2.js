const customersBrasilia = [
    "André",
    "Pedro",
    "Lucas",
    "Mariana"
]

const customersGoiania = [
    "Carlos",
    "Amanda",
    "Rafael"
]

const customersSaoPaulo = [
    "Fernanda",
    "Gabriel",
    "Juliana",
    "Bruno",
    "Camila"
]

const customersRioDeJaneiro = []


const countCustomers = customer => customer.length

const totalBrasilia = countCustomers(customersBrasilia)
const totalGoiania = countCustomers(customersGoiania)
const totalSaoPaulo = countCustomers(customersSaoPaulo)
const totalRioDeJaneiro = countCustomers(customersRioDeJaneiro)

const totalCustumer = totalBrasilia + totalGoiania + totalSaoPaulo + totalRioDeJaneiro

console.log(`Brasília: ${totalBrasilia}`)
console.log(`Goiânia: ${totalGoiania}`)
console.log(`São Paulo: ${totalSaoPaulo}`)
console.log(`Rio de Janeiro: ${totalRioDeJaneiro}`)
console.log(`Total de clientes: ${totalCustumer}`)