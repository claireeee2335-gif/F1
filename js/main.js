document.getElementById("startBtn").addEventListener("click", () => {
  const engine = document.getElementById("engine");
  const music = document.getElementById("introMusic");

  engine.play();
  music.play();

  setTimeout(() => {
    window.location.href = "/race.html";
  }, 1800);
});
