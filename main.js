function startRace() {
  document.getElementById("engine").play();
  document.getElementById("introMusic").play();
  setTimeout(() => {
    window.location.href = "race.html";
  }, 2000);
}
