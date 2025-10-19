//CREAR VARIABLES O CONSTANTES
a = 2
b = 3
total = a + b

// CONSOLE.LOG() PARA VER SI LOS CODIGOS FUNCIONAN EN LA TERMINAL
console.log(total)

//LLAMAR ELEMENTOS DEL HTML AL JS
numero = document.querySelector("#ID")
parrafo = document.getElementById("ID")
letra = document.getElementsByClassName("CLASS")
//numero, parrafo, letra u cualquiero otro nombre que le otorgemos va a ser el nuevo nombre del elemento llamado del HTML para ocuparlo en el JS
//querySelector debe ocupar # si llamas un ID o . si llamas una CLASE a no ser que ocupes directamente getElementById o ClassName , en esos casos no es necesario ocupar # o . para llamar al elemento


/*FUNCIONES*/

btn = document.querySelector("button") /*LLAMAR EL ELEMENTO*/
/*FUNCION NORMAL*/
function alertar() {
    alert("hola")
}
/*EXPRESION DE FUNCION*/
alertar = function () {
    alert("hola")
}
btn.addEventListener("click", alertar)
/* Ejemplo de uso Con función anónima */
btn.addEventListener("click", function () {
    alert("hola")
});

/*FUNCION DE FLECHA O ARROW*/
suma = (a, b) => a + b
/*ES LO MISMO QUE ...*/
suma = function (a, b) {
    return a + b
}
/* O */
function suma(a, b) {
    return a + b
}

/*PARAMETRO POR DEFECTO EN UNA FUNCION*/
function agregarBordes(elementId, color = 'red')/*COLOR = RED ES UN PARAMETRO POR DEFECTO VARIABLE*/ {
    elemento = document.querySelector('#' + elementId);
    elemento.style.border = "dashed 3px " + color
}

