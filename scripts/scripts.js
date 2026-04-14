var square = 1;
var nextOdd = 3;

document.getElementById("idfk").textContent = square;

function exponent() {
    square += nextOdd;
    nextOdd += 2;
    document.getElementById("idfk").textContent = square;
}