// JS Document
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formReserva");
  const destinoSelect = document.getElementById("direccion");
  const claseSelect = document.getElementById("clase");
  const infoDestino = document.getElementById("infoDestino");
  const infoClase = document.getElementById("infoClase");

  const chkIda = document.getElementById("chkIda");
  const chkRegreso = document.getElementById("chkRegreso");
  const idaInput = document.getElementById("ida");
  const regresoInput = document.getElementById("regreso");

  const contenedorReservas = document.getElementById("reservasGuardadas");

  // --- Datos base de vuelos ---
  const vuelos = {
    Irlanda: { destino: "Irlanda", hora: "08:30am", salida: "Ecuador - Quito", base: 450 },
    Mexico: { destino: "México", hora: "14:45pm", salida: "Ecuador - Quito", base: 75 },
    Colobia: { destino: "Colombia", hora: "10:15am", salida: "Ecuador - Quito", base: 90 },
  };

  // --- Mostrar info del destino seleccionado ---
  destinoSelect.addEventListener("change", function () {
    const valor = destinoSelect.value;

    if (vuelos[valor]) {
      const { destino, hora, salida } = vuelos[valor];
      infoDestino.style.display = "inline-block";
      infoDestino.innerHTML = `<strong>${destino}</strong> — ${hora} — Salida desde ${salida}`;
    } else {
      infoDestino.style.display = "none";
      infoDestino.innerHTML = "";
    }

    infoClase.innerHTML = "";
    infoClase.style.display = "none";
    claseSelect.value = "";
  });

  // --- Mostrar precio según clase ---
  claseSelect.addEventListener("change", function () {
    const destinoSeleccionado = destinoSelect.value;
    const claseSeleccionada = claseSelect.value;

    if (!destinoSeleccionado) {
      alert("Por favor, seleccione primero un destino.");
      claseSelect.value = "";
      return;
    }

    const vuelo = vuelos[destinoSeleccionado];
    let precio = vuelo.base;

    if (claseSeleccionada === "Premium") {
      precio += 400;
    }

    if (claseSeleccionada) {
      infoClase.style.display = "inline-block";
      infoClase.innerHTML = `<strong>Precio:</strong> $${precio}`;
    } else {
      infoClase.style.display = "none";
      infoClase.innerHTML = "";
    }
  });

  // --- Lógica de checkboxes Ida / Regreso ---
  chkIda.addEventListener("change", () => {
    idaInput.disabled = !chkIda.checked;
    idaInput.required = chkIda.checked;
    if (!chkIda.checked) idaInput.value = "";
  });

  chkRegreso.addEventListener("change", () => {
    regresoInput.disabled = !chkRegreso.checked;
    if (!chkRegreso.checked) regresoInput.value = "";
  });

  // --- Envío del formulario ---
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombres = document.getElementById("nombres").value;
    const apellidos = document.getElementById("apellidos").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;
    const destino = destinoSelect.value;
    const ida = idaInput.value;
    const regreso = regresoInput.value;
    const clase = claseSelect.value;

    if (!destino || !clase) {
      alert("Por favor seleccione un destino y una clase.");
      return;
    }

    const vuelo = vuelos[destino];
    let costo = vuelo.base;
    if (clase === "Premium") costo += 100;

    const textoRegreso = chkRegreso.checked && regreso
      ? `<p><strong>Regreso:</strong> ${new Date(regreso).toLocaleDateString()}</p>`
      : "<p><strong>Regreso:</strong> No aplica</p>";

    // Crear resumen temporal
    const contenedorInfo = document.createElement("div");
    contenedorInfo.classList.add("resumen-vuelo");
    contenedorInfo.innerHTML = `
      <h3 style="text-align:center;">✅ Reserva Confirmada</h3>
      <p><strong>${nombres} ${apellidos}</strong></p>
      <p>${correo} &nbsp;&nbsp;&nbsp; ${telefono}</p>
      <hr>
      <p><strong>Destino:</strong> ${vuelo.destino}</p>
      <p><strong>Salida desde:</strong> ${vuelo.salida}</p>
      <p><strong>Salida:</strong> ${chkIda.checked && ida ? new Date(ida).toLocaleDateString() : "No aplica"} 
      &nbsp;&nbsp;&nbsp; <strong>Hora:</strong> ${vuelo.hora}</p>
      ${textoRegreso}
      <p><strong>Clase:</strong> ${clase}</p>
      <p><strong>Costo:</strong> $${costo}</p>
      <p style="color:red; font-weight:bold;">NOTA: Estar 30 minutos antes del vuelo</p>
      <div style="text-align:center; margin-top:15px;">
        <button type="button" class="btn btn-success btnConfirmar">Confirmar</button>
        <button type="button" class="btn btn-danger btnEliminar">Eliminar</button>
      </div>
    `;

    const resumenAnterior = document.querySelector(".resumen-vuelo");
    if (resumenAnterior) resumenAnterior.remove();
    form.insertAdjacentElement("afterend", contenedorInfo);

    // --- Eventos de los botones ---
    const btnConfirmar = contenedorInfo.querySelector(".btnConfirmar");
    const btnEliminar = contenedorInfo.querySelector(".btnEliminar");

    // Confirmar reserva
    btnConfirmar.addEventListener("click", function () {
      const reserva = {
        nombres,
        apellidos,
        correo,
        telefono,
        destino,
        ida,
        regreso,
        clase,
        costo,
      };

      // Guardar en localStorage
      const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
      reservas.push(reserva);
      localStorage.setItem("reservas", JSON.stringify(reservas));

      btnConfirmar.disabled = true;
      btnConfirmar.textContent = "✔ Confirmado";
      btnConfirmar.classList.remove("btn-success");
      btnConfirmar.classList.add("btn-secondary");
      alert("Reserva guardada exitosamente ✅");

      mostrarReservas(); // Actualiza la lista visual
    });

    // Eliminar reserva temporal
    btnEliminar.addEventListener("click", function () {
      contenedorInfo.remove();
    });
  });

  // --- Mostrar reservas guardadas ---
  function mostrarReservas() {
    const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
    contenedorReservas.innerHTML = "";

    if (reservas.length === 0) {
      contenedorReservas.innerHTML = "<p class='text-center text-muted'>No hay vuelos confirmadas.</p>";
      return;
    }

    reservas.forEach((r, index) => {
      const card = document.createElement("div");
      card.classList.add("card", "mb-3", "shadow-sm");
      card.innerHTML = `
        <div class="card-body">
		  <h3 style="text-align:center;"> Vuelo Confirmado</h3>
          <h5 class="card-title">${r.nombres} ${r.apellidos}</h5>
          <p class="card-text"><strong>Destino:</strong> ${r.destino}</p>
          <p class="card-text"><strong>Clase:</strong> ${r.clase}</p>
          <p class="card-text"><strong>Costo:</strong> $${r.costo}</p>
          <button class="btn btn-danger btn-sm eliminarGuardada" data-index="${index}">Eliminar</button>
        </div>
      `;
      contenedorReservas.appendChild(card);
    });

    // Botones para eliminar reservas guardadas
    document.querySelectorAll(".eliminarGuardada").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
        reservas.splice(index, 1);
        localStorage.setItem("reservas", JSON.stringify(reservas));
        mostrarReservas();
      });
    });
  }

  // Mostrar reservas al cargar la página
  mostrarReservas();
});


