const key1 = document.getElementById('key')


function pintar(element, color) {
    element.style.backgroundColor = color
}
function agregarelemento(id) {
    contenedor = document.getElementsByClassName('container')[0]
    nuevoelemento = document.createElement("div")
    nuevoelemento.classList.add("box")
    nuevoelemento.id = "key2"
    contenedor.appendChild(nuevoelemento)
    return nuevoelemento
}
document.addEventListener("keydown", function (event) {
    if (event.key === "a" || event.key === "A") {
        pintar(key1, 'pink')
    }
    else if (event.key === "s" || event.key === "S") {
        pintar(key1, 'orange')
    }
    else if (event.key === "d" || event.key === "D") {
        pintar(key1, 'skyblue')
    }
    else if (event.key === "q" || event.key === "Q") {
        const nuevo = agregarelemento()
        pintar(nuevo, 'purple')
    }
    else if (event.key === "w" || event.key === "W") {
        const nuevo = agregarelemento()
        pintar(nuevo, 'gray')
    }
    else if (event.key === "e" || event.key === "E") {
        const nuevo = agregarelemento()
        pintar(nuevo, 'brown')
    }
})
