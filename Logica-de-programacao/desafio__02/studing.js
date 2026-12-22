const numbers = [12, 5, 8, 21, 4, 17, 10, 3]

function countEvenOdd (numbers) {
    let even = 0
    let odd = 0

    for(let i = 0; i < numbers.length; i++) {
        if(numbers[i] % 2 === 0) {
            even++
        } else {
            odd++
        }
    }

    return {even, odd}
}

function countWithForOf(numbers) {
    let even = 0
    let odd = 0 

    for(const number of numbers) {
        if(number % 2 === 0) {
            even++
        } else {
            odd++
        }

        return {even, odd}
    }
}

//Classificação de números
const NewArrayNumbers = [-10, 5, 0, -3, 8, 0, 12, -7]

function classifyWithFor(NewArrayNumbers) {
    let positve = 0
    let negative = 0
    let equalZero = 0

    for(let i = 0; i < NewArrayNumbers.length; i++) {
        if(NewArrayNumbers[i] < 0) {
            negative++

        } else if(NewArrayNumbers[i] === 0) {
            equalZero++

        } else {
            positve++
        }
    }

    return {positve, negative, equalZero}

}

function classifyWithForOf(NewArrayNumbers) {
    let positive = 0
    let negative = 0
    let equalZero = 0

    for(const element of NewArrayNumbers) {
        if(element < 0) {
            negative++

        } else if(element === 0) {
            equalZero++

        }else {
            positive++
        }
    }

    return {positive, negative, equalZero}
}


//results
// console.log(countEvenOdd(numbers))
// console.log(classifyWithFor(NewArrayNumbers))
// console.log(classifyWithForOf(NewArrayNumbers))

const testCases = [
    [-10, 5, 0, -3, 8, 0, 12, -7],
    [1, 2, 3],
    [-1, -2, -3],
    [0, 0],
    []
]

function testWithFor (testCases) {
    let positive = 0
    let negative = 0
    let equalZero = 0
    let empty = 0

    for(let i = 0; i < testCases.length; i++) {
        if(testCases[i].length === 0) {
            empty++
        }

        for(let j = 0; j < testCases[i].length; j++) {

            const position = testCases[i][j]

            if(position < 0) {
                negative++
            
            } else if(position === 0) {
                equalZero++
        
            } else {
                positive++
            }
        }
    }

    return {positive, negative, equalZero, empty}
}

function testWithForOf(testCases) {
    let positive = 0
    let negative = 0
    let equalZero = 0
    let empty = 0

    for(const positions of testCases) {
        if(positions.length === 0) {
            empty++
        }

        for(const position of positions) {
            const number = position

            if(number < 0) {
                negative++
            
            } else if(number === 0) {
                equalZero++
        
            } else {
                positive++
            }
        }
    }

    return {positive, negative, equalZero, empty}
}

function test(testCases) {
    let positive = 0
    let negative = 0
    let zero = 0

    for (const number of testCases) {
        if (number < 0) {
            negative++
        } else if (number === 0) {
            zero++
        } else {
            positive++
        }
    }

    return { positive, negative, zero }
}

testCases.forEach(testCase => {
    console.log(test(testCase))
})

// console.log(test(NewArrayNumbers))