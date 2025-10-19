const rojo = document.getElementById('rojo')
const azul = document.getElementById('azul')
const verde = document.getElementById('verde')
const amarillo = document.getElementById('amarillo')

function pintar(element, color) {
    element.style.backgroundColor = color
}

rojo.addEventListener("click", () => {
    pintar(rojo, 'black')
})
azul.addEventListener("click", () => {
    pintar(azul, 'black')
})

amarillo.addEventListener("click", () => {
    pintar(amarillo, 'black')
})
verde.addEventListener("click", () => {
    pintar(verde, 'black')
})