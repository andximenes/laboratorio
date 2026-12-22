const numbers = [10, 25, 30, 45, 50, 65]

function countWithFor(numbers) {
    let count = 0 
    for(let i = 0; i < numbers.length; i++) {
        count++
    }
    return count
}

function countWithForOf(numbers) {
    let count = 0
    for(const number of numbers) {
        count++
    }
    return count
}

function countWithLength(numbers) {
    return numbers.length
}

const countWithArrowFunction = numbers => numbers.length

console.log(countWithFor(numbers))
console.log(countWithForOf(numbers))
console.log(countWithLength(numbers))
console.log(countWithArrowFunction(numbers))