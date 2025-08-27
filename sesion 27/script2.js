function clasificarEdad() {
  let input = document.getElementById("edad").value.trim();
  let age = parseInt(input, 10);
  let resultado;

  if (isNaN(age) || age < 2) {
    resultado = "bebe";
  } else if (age < 12) {
    resultado = "Niño";
  } else if (age <= 18) {
    resultado = "Adolescente";
  } else if (age < 60) {
    resultado = "Adulto";
  } else if (age >= 60) {
    resultado = "Adulto mayor";
  }

  document.getElementById("veredicto").textContent = "Resultado: " + resultado;
}
