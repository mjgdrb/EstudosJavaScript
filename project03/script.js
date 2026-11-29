function count(){

    var tstart = window.document.getElementById('txtstart')
    var tend = window.document.getElementById('txtend')
    var tstep = window.document.getElementById('txtstep')

    if(tstart.value.length == 0 || tend.value.length == 0 || tstep.value.length == 0){
        window.alert('It seems like there is some values missing...')
    }else{
        var start = Number(tstart.value)
        var end = Number(tend.value)
        var step = Number(tstep.value)

        var res = window.document.getElementById('res')

        res.innerHTML = '🟩 '


        if(step == 0){
            step = 1
        }

        if((end < start && step > 0 ) || (end > start && step < 0)){
            step *= (-1)
        } 

        if(end < start && step < 0 ){
            for(start; start >= end; start += step){
                res.innerHTML += `${start} \u{1F449}`
                
            }
        res.innerHTML += `\u{1F3C1}`

        }

        if(end > start && step > 0 ){
            for(start; start <= end; start += step){
                res.innerHTML += `${start} \u{1F449}`
            }
        res.innerHTML += `\u{1F3C1}` 
        }

    }

    
     
}