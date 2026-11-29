function load(){
    var res = window.document.getElementById('res')

    /* Age related */
    var date = new Date()
    var year = date.getFullYear()
    var txtyear = window.document.getElementById('txtyear')

    /* Age error related */
    if(txtyear.value.length == 0 || txtyear.value > year){
        alert('Its seems there is a problem with your Year of birth')
    }else{
        /* Age related */
        var age = year - Number(txtyear.value)

        /* Image related */
        var img = document.createElement('img')
        img.setAttribute('id', 'photo')

        /* Gender related */
        var radgender = document.getElementsByName('radgender')
        var gender = radgender[0].checked ? 'man':'woman'

        if(gender == 'man'){
            /* Man related */
            if(age >= 0 && age < 10){
                img.setAttribute('src', 'images/boy_kid.png')
            }else if(age < 18){
                img.setAttribute('src', 'images/boy_teen.png')
            }else if(age < 35){
                img.setAttribute('src', 'images/boy_01.png')
            }else if(age < 50){
                img.setAttribute('src', 'images/boy_02.png')
            }else{
                img.setAttribute('src', 'images/boy_elder.png')
            }
            

        }else{
            /*Woman related */
            if(age >= 0 && age < 10){
                img.setAttribute('src', 'images/girl_kid.png')
            }else if(age < 18){
                img.setAttribute('src', 'images/girl_teen.png')
            }else if(age < 35){
                img.setAttribute('src', 'images/girl_01.png')
            }else if(age < 50){
                img.setAttribute('src', 'images/girl_02.png')
            }else{
                img.setAttribute('src', 'images/girl_elder.png')
            }

        }

        res.style.textAlign = 'center'

        res.innerHTML = `The system detected a ${age} years old ${gender}.`
        res.appendChild(img)
    }
    

}