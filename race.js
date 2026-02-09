let position = 0;

function moveCar() {
  position += 40;
  document.getElementById("car").style.left = position + "px";
}
