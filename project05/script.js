const { createElement } = require("react")

function add(){
    var txtn = document.getElementById('txtn')

    if(txtn.value.length == 0){
        alert('You need to type a number before adding')
    }else{

    var tab = document.getElementById('selecttable')

    var n = Number(txtn.value)

    var item = document.createElement('option')
    item.text = `Value ${n} added`
    tab.appendChild(item)

        










    }
}