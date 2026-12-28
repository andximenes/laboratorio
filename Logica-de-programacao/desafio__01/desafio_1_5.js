
const inventory = [
    { id: 1, name: "Keyboard", quantity: 15 },
    { id: 2, name: "Mouse", quantity: 30 },
    { id: 3, name: "Monitor", quantity: 8 },
    { id: 4, name: "Headset", quantity: 12 },
    { id: 5, name: "Notebook", quantity: 5 }
]

const analyzeInventory = inventory => {
    const totalProducts = inventory.length

    const totalUnits = inventory.reduce(
        (acc, inventory) => acc + inventory.quantity,
        0
    )

    return {totalProducts, totalUnits}
}

console.log(analyzeInventory(inventory))
console.log(analyzeInventory([]))
