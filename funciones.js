const calcularPromedio = () =>{
  const inputs = document.querySelectorAll(".nota");
  let suma = 0;
  let cantidad = inputs.length;

  inputs.forEach(input => {
    suma += parseFloat(input.value) || 0;
  });

  let promedio = suma / cantidad;

  document.getElementById("resultado").innerText = 
    `El promedio es: ${promedio.toFixed(2)}`;
}

const limpiarNotas =() =>{
  // Seleccionamos todos los inputs y los vaciamos
  const inputs = document.querySelectorAll(".nota");
  inputs.forEach(input => {
    input.value = "";
  });

  // Limpiamos también el resultado
  document.getElementById("resultado").innerText = "";
}
