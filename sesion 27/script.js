function calcular() {
  let numero1 = parseFloat(document.getElementById("num1").value);
  let numero2 = parseFloat(document.getElementById("num2").value);
  let operacion = document.querySelector("input[name='operaciones']:checked").value;
  console.log(numero1, numero2, operacion);

  let resultado; // <-- Aquí se declara correctamente

  switch (operacion) {
    case "+": resultado = numero1 + numero2;
      break;
    case "-": resultado = numero1 - numero2;
      break;
    case "*": resultado = numero1 * numero2;
      break;
    case "/": resultado = numero1 / numero2;
      break;
    default:
      resultado = "Operación no válida";
  }

  document.getElementById("resultado").textContent = resultado;
}
