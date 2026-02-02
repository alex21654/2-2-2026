let pepe = parseInt(window.prompt("Digues-me un numero"))
function esPar(num){
let resto =num%2
console.log(resto)
if(resto ==0){
console.log("El número "+num+" és PAR")
}else{
    console.log("El número "+num+" és IMPAR")
}

}

esPar(pepe)