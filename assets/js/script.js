const ele = document.getElementById("ele1")
const ele2 = document.getElementById("ele2")


ele.addEventListener("click", () => {
    pintar(ele, 'yellow')
})
ele2.addEventListener('click', () => {
    pintar(ele2,)
})
function pintar(element, color = 'green') {
    element.style.backgroundColor = color
}
