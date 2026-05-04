function meses(params) {
    let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    console.log(meses);
}



//2
function valor() {
    var valores = [true, 5, false, "hola", "adios", 2];
    var suma = (valores[1]+valores[5]);
    var resta = (valores[1]-valores[5]);
    var potencia = (valores[1]**valores[5]);
    var division = (valores[1]/valores[5]);
    var multiplicacion = (valores[1]*valores[5]);
    
    console.log ("la suma es: ", suma);
    console.log ("la resta es: ", resta);
    console.log ("la potencia es: ", potencia);
    console.log ("la division es: ", division);
    console.log ("la sumamultiplicacin es: ", multiplicacion);

if (valores[3].length < valores[4].length){
    
    console.log("la afirmacion es: ", valores[0]);
   }
if (valores[3].length < valores[4].length){

    console.log("la afirmacion es: ", valores[0]);
   }
}





//3
function numeros(){

}
var numero1 = 5;
var numero2 = 8;

if(numero1<numero2) {
console.log("numero1 no es mayor que numero2");
}
if(numero2 > 0) {
console.log("numero2 es positivo");
}
if(numero1 != 0 || numero1 < 0) {
console.log("numero1 es negativo o distinto de cero");
}
if(++numero1 < numero2) {
console.log("Incrementar en 1 unidad el valor de numero1 no lo hace mayor o igual que numero2");
}





function dni(){

var letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

var numeroDNI = prompt("Introduce tu número de DNI:");
var letra = prompt("Introduce la letra de tu DNI:");

if (isNaN (numeroDNI) || numeroDNI == " " || numeroDNI < 0 || numeroDNI > 99999999){
    console.log("DNI incorrecto")
}
 
else {
    var resto = numeroDNI % 23;

    console.log("el resto es", resto);
    console.log("la letra elegida es", letras[resto]);


if (letra==letras[resto]) {
        console.error("la letra coincide");
    } 
    else {
        console.error("la letra no coincide");
    }
 }
}

///ejercicio 5 es basicamEl factorial de un número entero n es una operación matemática que consiste en multiplicartodos los factores n x (n-1) x (n-2) x ... x 1. Así, el factorial de 5 (escrito como 5!) es igual a:5! = 5 x 4 x 3 x 2 x 1 = 120 Utilizando la estructura for, crear unscript que calcule el factorial de un número entero.
function factorial(){

var numero=prompt("ingrese un numero");
    if (isNaN (numero) || numero == null || numero < 0 || numero == " "){
    console.log("error, intentalo de nuevo")
}
else{ 
    let resultado = 1; 
    for(let i= numero; i>0; i--){
        resultado = resultado*i;
        console.log(numero, "! = ", numero, "x", i);
    }
    console.log("el resultado es", resultado)
  }
}

//ejercicio 6 Escribir el código de una función a la que se pasa como parámetro un número entero y devuelve como resultado una cadena de texto que indica si el número es par o impar.Mostrar por pantalla el resultado devuelto por la funcion.;

function funci(){
var numero = prompt("ingrese un numero");
if(isNaN (numero) || numero == null || numero == "" ){
    document.writeln("El numero ingresado no es un numero. ")
}
else if (numero%2===0){
    document.writeln("el numero es par");
}
else {
    document.writeln("el numero es impar");
  }
}

//EJERCICIO 7 Definir una función que muestre información sobre una cadena de texto que se le pasacomo argumento. A partir de la cadena que se le pasa, la función determina si esa cadena está formada sólo por mayúsculas, sólo por minúsculas o por una mezcla de ambas.
function mayusculayminuscula(){
var texto = prompt("ingrese un texto");
if(!isNaN(texto ) || texto == null || texto == ""){
    console.error("el texto que has añadido es incorrecto")

}

else if (texto == texto.toUpperCase()){
    console.log ("texto esta hecho con mayusculas")
}
else if (texto == texto.toLowerCase()){
    console.log ("texto esta hecho con minusculas")
}
else {
    console.log("el texto esta hecho con mayusculas y minusculas")
}
}






//ejercicio 8
function palindromo(){
var texto = prompt("pone un texto");
var textoanalizado=texto.replaceAll(" ","").toLowerCase();
var textomodificado=textoanalizado.split("").reverse().join("");
if(texto==textomodificado){
    console.log("es un palindromo")
}
else {
    console.log("no es un palindromo")
  } 
}

//EJERCICIO 9 Definir la siguiente jerarquía de objetos, haciendo uso de los prototipos de JavaScript: Objeto Persona con las propiedades nombre, edad y género, y el método obtDetalles(), que muestra por pantalla las propiedades de la persona. Objeto Estudiante, que hereda de Persona, e incluye las propiedades curso y grupo y el método registrar(). Objeto Profesor, que hereda de Persona, e incluye las propiedades asignatura y nivel y el método asignar(). Crear los objetos y casos de prueba necesarios para comprobar el correcto funcionamiento de la jerarquía.
function persona(){
    /* PERSONA */
    function Persona(nombre, edad, genero){
        this.nombre = nombre;
        this.edad = edad;
        this.genero = genero;
    }

    Persona.prototype.obtDetalles = function(){
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Genero: ${this.genero}`);
    };

     /* ESTUDIANTE */
    function Estudiante(nombre, edad, genero, curso, grupo){
        Persona.call(this, nombre, edad, genero);
        this.curso = curso;
        this.grupo = grupo;
    }

    Estudiante.prototype = Object.create(Persona.prototype);
    Estudiante.prototype.constructor = Estudiante;

    Estudiante.prototype.registrar = function(){
        console.log(`${this.nombre} ha sido registrado en el curso ${this.curso} y grupo: ${this.grupo}`);
    }

      /* PROFESOR */
    function Profesor(nombre, edad, genero, asignatura, nivel){
        Persona.call(this, nombre, edad, genero);
        this.asignatura = asignatura;
        this.nivel = nivel;
    }
    
    Profesor.prototype = Object.create(Persona.prototype);
    Profesor.prototype.constructor = Profesor;
    
    Profesor.prototype.asignar = function(){
        console.log(`${this.nombre} ha sido asignado a la asignatura ${this.asignatura} y nivel ${this.nivel}`);
    }
}

    //ejercicio 10 final papu function EjercicioN10() 
    function final(){


    let arr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    for(var i = 0; i < 36000; i++)
    {
        let dado1 = Math.floor(Math.random() * 6) + 1;
        let dado2 = Math.floor(Math.random() * 6) + 1;
        let suma = dado1 + dado2;
        arr[suma] = arr[suma] + 1;
    }

    console.log(arr);

    for(let j = 2; j < 12; j++)
    {
        console.log("El numero " + j + " salió: "+ arr[j]+ " veces en total.");  
    }
}