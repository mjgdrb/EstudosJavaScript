let txtn = document.querySelector('input#txtn')
let tab = document.querySelector('select#selecttable')
let res = document.querySelector('div#res')
let values = []

function isNumber(n){

    if(Number(n) >= 1 && Number(n) <= 100){
        return true 

    }else{
        return false
    }
}

function inList(n, list){

    if(list.indexOf(Number(n)) != -1){
        return true 
    }else{
        return false
    }

}

function add(){
    if(isNumber(txtn.value) && !inList(txtn.value, values)){
       
        var n = Number(txtn.value)
        
        values.push(n)

        let item = document.createElement('option')
        item.text = `Value ${n} added`
        tab.appendChild(item)

    }else{
        alert('Invalid value. Try another one.')
    }
    txtn.value = ''
    res.innerHTML = ''
    txtn.focus()
}

function analyse(){
    if(values.length == 0){
        alert('You havent added any value yet')
    }else{
        
        res.innerHTML = ''

        let total = values.length

        res.innerHTML += `<p>You added <strong>${total}</strong> value/s!</p>`

        let max = values[0]
        let min = values[0]

        let sum = 0

        for(let position in values){

            sum+=values[position]

            if(values[position] > max){
                max = values[position]
            }else if(values[position] < min){
                min = values[position]
            }
        }

        let media = sum / total

        res.innerHTML += `<p>The maximum value added was <strong>${max}</strong>!</p>`
        res.innerHTML += `<p>The minimum value added was <strong>${min}</strong>!</p>`
        res.innerHTML += `<p>The sum of all values added is <strong>${sum}</strong>!</p>`
        res.innerHTML += `<p>The media of all values added is <strong>${media.toFixed(2)}</strong>!</p>`

    }
}