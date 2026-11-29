function table(){
    var txtn = document.getElementById('txtn')
    var tab = document.getElementById('selecttable')

    if(txtn.value.length == 0){
        alert('You need to type a number')
    }else{
        var n = Number(txtn.value)

        tab.innerHTML = ''
        for(var i = 1; i <= 10; i++){
            var item = document.createElement('option')
            item.text = `${n} X ${i} = ${n * i}`
            item.value = `v${i}`
            tab.appendChild(item)
        }
    }


}