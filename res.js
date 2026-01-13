let display;
let value = "";

document.addEventListener("DOMContentLoaded", () => {
  display = document.querySelector(".result");
});

function update() {
  display.innerText = value;
}

function ac() {
  value = "";
  update();
}

function c() {
  value = value.slice(0, -1);
  update();
}

function precentage() {
  if (value !== "") {
    value = (parseFloat(value) / 100).toString();
    update();
  }
}

function division() {
  value += "/";
  update();
}

function muilt() {
  value += "*";
  update();
}

function sub() {
  value += "-";
  update();
}

function add() {
  value += "+";
  update();
}

function dot() {
  value += ".";
  update();
}

function equal() {
  try {
    value = eval(value).toString();
    update();
  } catch {
    value = "Error";
    update();
  }
}

function zero(){ value += "0"; update(); }
function one(){ value += "1"; update(); }
function two(){ value += "2"; update(); }
function three(){ value += "3"; update(); }
function four(){ value += "4"; update(); }
function five(){ value += "5"; update(); }
function six(){ value += "6"; update(); }
function seven(){ value += "7"; update(); }
function eight(){ value += "8"; update(); }
function nine(){ value += "9"; update(); }
