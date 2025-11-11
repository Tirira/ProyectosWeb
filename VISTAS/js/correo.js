// JavaScript Document

function validarCorreo() {
  const emailInput = document.getElementById('emailInput');
  const email = emailInput.value;
  
  const regex = /^[a-zA-Z0-9._%+-+@(gmail\.com|hotmail\.com|yahoo\.com|ist17dejulio\.edu\.ec)$/;
  
  if (regex.test(email)) {
    alert("El formato de correo es válido.");
  } else {
    alert("El formato de correo no es válido.");
  }
}


