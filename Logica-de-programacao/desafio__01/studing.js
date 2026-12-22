const numbers = [12, 5, 8, 21, 4, 17, 10, 3];

//Conta a quantidade de elementos dentro do array
function countNumbers(numbers) {
    let count = 0

    for(let i = 0; i < numbers.length; i++) {
        count++
    }

    return count 
}

//segunda maneira 
function countElements(numbers) {
    let count = 0
    for(const number of numbers){
        count++
    }
    return count
}

//terceira maneira
function countLength(numbers) {
    return numbers.length
}

//com arrow function
const count = numbers => numbers.length;

console.log(countNumbers(numbers))
console.log(countElements(numbers))
console.log(countLength(numbers))
console.log(count(numbers))