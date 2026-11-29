/* Objects */

let friend = {
    name: 'John',
    age:31,
    gender: 'M',
    isTired: false, 
    walk(){
        console.log(`${this.name} is walking`)
        this.isTired = true;
    },
    aged(a=0){
        console.log(`${this.name} is aging`)
        this.age += a
    }
}

console.log(`${friend.name} is ${friend.age} years old`)

friend.aged(2)

console.log(`${friend.name} is ${friend.age} years old`)