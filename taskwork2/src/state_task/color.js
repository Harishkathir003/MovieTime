const btn = document.getElementById("btn");
const colorText = document.getElementById("colorText");
const wrap = document.getElementById("wrap");

const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

btn.addEventListener("click", bgColor);

function randomColor() {
    let randomIndex = Math.floor(Math.random() * 16);
    let value = hex[randomIndex];

    return value;
}

function bgColor() {
    let hexColor = "#";

    for (let i = 1; i <= 6; i++) {
        hexColor += randomColor();
    }

    wrap.style.backgroundColor = hexColor;
    colorText.textContent = hexColor;
     colorText.style.color = hexColor;
}