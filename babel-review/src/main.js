const calculateTotal = (price, quantity) => {
    return price * quantity
}

console.log(calculateTotal(50, 5))

const user = {
    name: "André",
    age: 25
}

const showUser = (user) =>{
    const {name, age} = user
    return `${name} tem ${age} anos`
}

console.log(showUser(user))