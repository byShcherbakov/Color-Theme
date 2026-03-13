 const button = document.getElementById("btn");
// Слоавить цвет
const color = document.querySelector(".color");


// const colors = [
//     "#FF5733",
//     "#F9FF33",
//     "#3371FF",
//     "red",
//     "green",
//     "blue",
//     "rgb(85,255,51)"
// ];


const hex = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
];


// действмие
button.addEventListener("click", function() {
    let hexColor =RandomColor()   // colors[getRandomColor()]
    //обращение
    document.body.style.backgroundColor = hexColor;
    //обмен содержимого
    color.textContent = hexColor;

})



 function RandomColor() {
    let CoLor = "#"
    for(let i = 0; i <6; i++){
        CoLor +=hex[getRandomColor()]
    }

    return CoLor
 }

 function getRandomColor() {
     return Math.floor(Math.random(hex)*hex.length)

 }
