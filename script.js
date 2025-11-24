const container = document.getElementById("cards-container");
const buttons = document.querySelectorAll(".period-btn");

let data = [];
let currentPeriod = "daily";

fetch("data.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    renderCards();
  });

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentPeriod = btn.dataset.period;
    renderCards();
  });
});

function renderCards() {
  container.innerHTML = "";
  data.forEach(item => {
    const time = item.timeframes[currentPeriod];
    const card = document.createElement("div");
    card.className = `card ${item.title.toLowerCase().replace(" ", "")}`;
    card.innerHTML = `
      <div class="card-bg"></div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.title}</h3>
          <span class="dots">•••</span>
        </div>
        <div class="card-body">
          <p class="hours">${time.current}hrs</p>
          <p class="previous">Last Week - ${time.previous}hrs</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}
