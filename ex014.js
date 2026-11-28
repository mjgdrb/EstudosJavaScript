var agora = new Date()
var hora = agora.getHours

if(hora < 12){
    console.log('bom dia')
}else if(hora >= 18){
    console.log('boa noite')
}else{
    console.log('boa tarde')
}