const btnGuardar = document.getElementById("btnGuardar");
const btnGuardarElemento = document.getElementById("btnGuardarElemento");
const btnSumar = document.getElementById("btnSumar");


if (btnGuardar) {
  btnGuardar.addEventListener("click", function() {
    const numVectores = document.getElementById("numVectores").value.trim();
    const numElementos = document.getElementById("numElementos").value.trim();

    if (numVectores === "" || numElementos === "") {
      return;
    }

    localStorage.setItem("numVectores", numVectores);
    localStorage.setItem("numElementos", numElementos);
    window.location.href = "vectores2.html";
  });
}



if (btnGuardarElemento) {
  const numVectores = parseInt(localStorage.getItem("numVectores"));
  const numElementos = parseInt(localStorage.getItem("numElementos"));

  if (isNaN(numVectores) || isNaN(numElementos)) {
    window.location.href = "vectores.html"; 
  }

  const titulo = document.getElementById("titulo");
  const inputElemento = document.getElementById("inputElemento");
  const resultado = document.getElementById("contenedorResultados");
  const resultadoSuma = document.getElementById("resultadoSuma");

  let vectorActual = 1;
  let CadenaVectores = [];

  titulo.textContent = `Vector ${vectorActual} de ${numVectores} (Elementos: ${numElementos})`;
  btnGuardarElemento.addEventListener("click", function() {
    const valor = inputElemento.value.trim();
    if (!valor || isNaN(valor)) {
      return;
    }

    if (!CadenaVectores[vectorActual - 1]) CadenaVectores[vectorActual - 1] = [];
    CadenaVectores[vectorActual - 1].push(Number(valor));
    inputElemento.value = "";

    resultado.innerHTML = CadenaVectores.map((v, i) => `<p><b>Vector ${i + 1}:</b> [${v.join(", ")}]</p>`).join("");

    if (CadenaVectores[vectorActual - 1].length === numElementos) {
      if (vectorActual < numVectores) {
        vectorActual++;
        titulo.textContent = `Vector ${vectorActual} de ${numVectores} (Elementos: ${numElementos})`;
      } else {
        btnGuardarElemento.disabled = true;
      }
    }
  });

  btnSumar?.addEventListener("click", function() {
    const sumaTotal = CadenaVectores.flat().reduce((total, num) => total + num, 0);
    resultadoSuma.innerHTML = `<h5>La suma es: <b>${sumaTotal}</b></h5>`;
  });
}

