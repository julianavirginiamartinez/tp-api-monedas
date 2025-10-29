const prompt = require("prompt-sync")();
const fecha = prompt("Ingrese la fecha (YYYY-MM-DD): ");
fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${fecha}/v1/currencies/eur.json`)
  .then(r => r.ok ? r.json() : Promise.reject("Fecha no encontrada"))
  .then(d => console.log(`1 EUR = ${d.eur.ars} ARS (${fecha})`))
  .catch(e => console.log("Error:", e));
