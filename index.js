function ejercicio1() {
    const meses = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
        console.log(meses);
}
function ejercicio2() {
    var valores = [true, 5, false, "hola", "adios", 2];
    var texto1 = valores[3]; // "hola"
    var texto2 = valores[4]; // "adios"
}
function ejercicio3() {
    
if(texto1 > texto2){
     console.log("El texto mayor es:", texto1, ".")
console.log("El texto menor es:", texto2, ".")
    }
    {}
var verdadero = valores[0]
 var falso = valores [2]
 console.log("resultado verdadero:", resultadotrue);
    console.log("resultado falso:", resultadofalso);
{
    var numero1 = 5;
var numero2 = 8;
if(numero1<numero2) {
console.log("numero1 no es mayor que numero2");
}
if(numero2 > 0) {
console.log("numero2 es positivo");
}
if(numero1 < 0 || numero1 != 0) {
console.log("numero1 es negativo o distinto de cero");
}
if(++numero1 < numero2) {
console.log("Incrementar en 1 unidad el valor de numero1 no lo hace mayor o igual que numero2");
}
}

var numeroDNI = parseInt(prompt("Introduce tu número de DNI:"));
var letraUsuario = prompt("Introduce la letra de tu DNI:");

var letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

if (numeroDNI < 0 || numeroDNI > 99999999) {
    console.error("El número proporcionado no es válido.");
} 
else {
    var resto = numeroDNI % 23;
    var letraCalculada = letras[resto];

    if (letraCalculada !== letraUsuario.toUpperCase()) {
        console.error("la letra que ha indicado no es correcta");
    } else {
        console.error("el numero yla letra del DNI es incorrecta");
    }
 }
}
///ejercicio 5 es basicamEl factorial de un número entero n es una operación matemática que consiste en multiplicartodos los factores n x (n-1) x (n-2) x ... x 1. Así, el factorial de 5 (escrito como 5!) es igual a:5! = 5 x 4 x 3 x 2 x 1 = 120 Utilizando la estructura for, crear unscript que calcule el factorial de un número entero.
var numero = 5; 
var resultado = 1; 
for (var i = numero; i > 0; i--)
    { resultado = resultado * i; } console.log("El factorial de " + numero + " es: " + resultado); 
document.writeln("<h2>El factorial de " + numero + "! es: " + resultado + "</h2>");

//ejercicio 6 Escribir el código de una función a la que se pasa como parámetro un número entero y devuelve como resultado una cadena de texto que indica si el número es par o impar.Mostrar por pantalla el resultado devuelto por la funcion.;
var numero = prompt("ingrese un numero");
if(isNaN (numero) || numero == null || numero == "" ){
    ocument.writeln("El numero ingresado no es un numero. ")
}
else if (numero%2===0){
    document.writeln("el numero es par");
}
else {
    document.writeln("el numero es impar");
}

//EJERCICIO Definir una función que muestre información sobre una cadena de texto que se le pasacomo argumento. A partir de la cadena que se le pasa, la función determina si esa cadena está formada sólo por mayúsculas, sólo por minúsculas o por una mezcla de ambas.

