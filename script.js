var colorName = document.getElementsByTagName("h1")[0]
var body = document.getElementsByTagName("body")[0]

var colors = [
    "Crimson",
    "DeepSkyBlue",
    "Gold",
    "Orchid",
    "Tomato",
    "SlateBlue",
    "OrangeRed",
    "DarkTurquoise",
    "HotPink",
    "LimeGreen",
    "RoyalBlue",
    "IndianRed",
    "Coral",
    "DarkViolet",
    "DodgerBlue"
]

function changeColor() {
    var randomNum = Math.floor(Math.random() * colors.length)
    body.style.backgroundColor = colors[randomNum]
    colorName.innerHTML = colors[randomNum]
    colorName.style.color = colors[randomNum]
}