
let number;
let Celsius;
let Fahrenheit;

document.getElementById("Celsius").onclick = function(){
number = document.getElementById("number").value;
number = Number(number);
Celsius = 5 / 9 * (number - 32);
document.getElementById("result").textContent = `${number} °F to °C is ${Celsius}°C`
}

document.getElementById("Fahrenheit").onclick = function(){
number = document.getElementById("number").value;
number = Number(number);
Fahrenheit = (9 / 5 * number) + 32;
document.getElementById("result").textContent = `${number} °C to °F is ${Fahrenheit}°F `
}