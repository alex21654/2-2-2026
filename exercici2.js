  let añoNacimiento = parseInt(window.prompt("A quin any vas néixer?"));
  let añoActual = 2026;
  let edad = añoActual - añoNacimiento;

  if (edad >= 18) {
    alert("Ets major d'edat");
  } else {
    alert("Ets menor d'edat. Et faltan " + faltan + " anys");
  }