
function load(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('img')
    var date = new Date()
    var hour = date.getHours()
    var minute = date.getMinutes()
    msg.innerHTML = `Its ${hour}:${minute}`

    if(hour >=0 && hour < 12){
        /* good morning */
        img.src = 'images/morningphoto.png'
        img.alt = 'Morning Photo'
    }else if(hour >= 12 && hour < 18){
        /* good afternoon*/
        img.src = 'images/afternoonphoto.png'
        img.alt = 'Afternoon Photo'
    }else{
        /* good night */
        img.src = 'images/nightphoto.png'
        img.alt = 'Night Photo'
    }

}
