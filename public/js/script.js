const button_car = document.querySelectorAll('.button-products')
const number = document.getElementById('number')

let contador = 1

button_car.forEach(button=>{
    button.addEventListener('click',(e)=>{
    e.preventDefault()
    number.innerHTML = contador++
})
})