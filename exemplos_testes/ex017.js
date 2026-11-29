let numbers = [7, 9, 3, 4]

console.log(`the vector is ${numbers}`)

numbers[1] = 5

console.log(`the vector is ${numbers}`)

console.log(`the vector has ${numbers.length} items`)

numbers.sort()

console.log(`the vector sorted is ${numbers}`)

numbers.push(3)

console.log(`the vector is ${numbers}`)

for(let i = 0; i < numbers.length; i++){
    console.log(numbers[i])
}

console.log('-------------')

for(i in numbers){
    console.log(numbers[i])
}

console.log(numbers.indexOf(1))

console.log(numbers.indexOf(5))

