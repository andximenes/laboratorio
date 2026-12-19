const products = [
    { name: "Teclado", price: 150, quantity: 2 },
    { name: "Mouse", price: 80, quantity: 1 },
    { name: "Monitor", price: 900, quantity: 1 }
]

const calcularTotalPedido = (itens) => {
    const total = itens.reduce((acumulador, {price, quantity}) =>{
        return acumulador + price * quantity
    }, 0)

    return total
}


const calcTotal = document.getElementById("total")

calcTotal.textContent = calcularTotalPedido(products).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

