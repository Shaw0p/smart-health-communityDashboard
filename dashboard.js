// ---------- Fake Data (later replace with API) ----------
const data = {
  users: 128,
  alerts: 5,
  symptoms: 43,
  reports: [
    "John reported fever and cough",
    "Maria reported headache",
    "Amit reported cold symptoms",
    "Sara reported breathing issues"
  ]
};

// ---------- Create Elements ----------
function createCard(title, value) {
  const card = document.createElement("div");
  card.style.background = "#1e293b";
  card.style.color = "white";
  card.style.padding = "20px";
  card.style.borderRadius = "10px";
  card.style.width = "180px";
  card.style.textAlign = "center";
  card.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";

  const h2 = document.createElement("h2");
  h2.textContent = value;

  const p = document.createElement("p");
  p.textContent = title;

  card.appendChild(h2);
  card.appendChild(p);
  return card;
}

function loadDashboard() {
  document.body.style.fontFamily = "Arial";
  document.body.style.background = "#0f172a";
  document.body.style.padding = "20px";

  const heading = document.createElement("h1");
  heading.textContent = "Community Health Dashboard";
  heading.style.textAlign = "center";
  heading.style.color = "white";
  document.body.appendChild(heading);

  const cardContainer = document.createElement("div");
  cardContainer.style.display = "flex";
  cardContainer.style.gap = "20px";
  cardContainer.style.justifyContent = "center";
  cardContainer.style.margin = "20px 0";

  cardContainer.appendChild(createCard("Total Users", data.users));
  cardContainer.appendChild(createCard("Active Alerts", data.alerts));
  cardContainer.appendChild(createCard("Symptoms Reported", data.symptoms));

  document.body.appendChild(cardContainer);

  const reportHeading = document.createElement("h2");
  reportHeading.textContent = "Recent Reports";
  reportHeading.style.color = "white";
  document.body.appendChild(reportHeading);

  const ul = document.createElement("ul");
  ul.style.listStyle = "none";
  ul.style.padding = "0";

  data.reports.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r;
    li.style.background = "#1e293b";
    li.style.margin = "10px 0";
    li.style.padding = "10px";
    li.style.borderRadius = "5px";
    li.style.color = "white";
    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}

window.onload = loadDashboard;
