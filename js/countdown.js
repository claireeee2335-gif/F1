const targetDate = new Date("Feb 20, 2026 00:00:00").getTime();
const tick = document.getElementById("tick");

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  document.getElementById("timer").innerText =
    days + " days to go 🏁";

  tick.play();
}, 1000);
