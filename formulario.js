const formulario = document.getElementById("formulario");

const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    respuesta.textContent =
        "¡Gracias por ser parte de Mente Activa! 🧠";

    formulario.reset();

});
