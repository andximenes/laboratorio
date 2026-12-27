//ETAPA 01 - Contagem de elementos
//Objetivo: desenvolver o raciocínio de repetição, contagem e utilização de acumuladores.

const numbers = [12, 5, 8, 21, 4, 17, 10, 3]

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

function countWithForEach(numbers){
    let count = 0

    numbers.forEach(number => {
        count++
    })

    return count
}

function countWithLength(numbers) {
    return numbers.length
}

//results
console.log(countWithFor(numbers))
console.log(countWithForOf(numbers))
console.log(countWithForEach(numbers))
console.log(countWithLength(numbers))