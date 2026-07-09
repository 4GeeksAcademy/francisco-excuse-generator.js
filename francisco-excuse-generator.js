const who = ["Mi perro", "Mi abuela", "El gato", "Un hacker"];
const action = ["se comió", "rompió", "escondió", "borró"];
const what = ["mi tarea", "mi laptop", "el wifi", "mi proyecto"];
const when = ["esta mañana", "ayer", "justo antes de clase", "mientras dormía"];
const history = [];

const random = array => Math.floor(Math.random() * array.length);

function renderHistory() {
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  history.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    historyList.appendChild(li);
  });
}

function generateExcuse() {
  const excuse = `${who[random(who)]} ${action[random(action)]} ${what[random(what)]} ${when[random(when)]}.`;
  document.getElementById("excuse").innerText = excuse;
  history.push(excuse);
  renderHistory();
}

document.getElementById("generateBtn").addEventListener("click", generateExcuse);
generateExcuse();