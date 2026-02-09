const target = new Date("Feb 20, 2026 00:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = target - now;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("timer").innerText =
    d + " days to go 🏁";

  document.getElementById("tick").play();
}, 1000);
