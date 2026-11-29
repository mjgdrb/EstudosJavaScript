function parImpar(n){
    if(n%2==0){
        return 'par'
    }else{
        return 'impar'
    }
}

let res = parImpar(11)

console.log(res)

function soma(n, m){
    return n+m
}

console.log(soma(1,2))

function fac(n){
    if(n == 1){
        return 1
    }else{
        return n * fac(n-1)
    }
}

console.log(fac(5))