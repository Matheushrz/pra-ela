const counter = document.getElementById("counter");
const startDate = new Date("2020-05-17T00:00:00");

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const years = Math.floor(days / 365);
  const rest = days % 365;

  counter.textContent = `${years} anos e ${rest} dias`;
}

updateCounter();
