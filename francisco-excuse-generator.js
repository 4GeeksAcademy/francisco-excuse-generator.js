const who = ["Mi perro", "Mi abuela", "El gato", "Un hacker"];
const action = ["se comió", "rompió", "escondió", "borró"];
const what = ["mi tarea", "mi laptop", "el wifi", "mi proyecto"];
const when = ["esta mañana", "ayer", "justo antes de clase", "mientras dormía"];

const random = array => Math.floor(Math.random() * array.length);

const excuse =
  who[random(who)] + " " +
  action[random(action)] + " " +
  what[random(what)] + " " +
  when[random(when)] + ".";

console.log(excuse);