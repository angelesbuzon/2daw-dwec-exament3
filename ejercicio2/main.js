var boton = document.getElementById("boton");
var galeria = document.getElementById("galeriaMensajitos");
var grande = document.getElementById("mensajeGrande");

window.onload = function() {
    boton.addEventListener("click", clicIzquierdoEnBoton => anadirMensaje(clicIzquierdoEnBoton));
    galeria.addEventListener("click", clicIzquierdoEnMensajito => activarMensaje(clicIzquierdoEnMensajito));    
    galeria.addEventListener("dblclick", dobleClicEnMensajito => eliminarMensaje(dobleClicEnMensajito));    
}

function anadirMensaje(clicIzquierdoEnBoton) {
    let input = "";
    do {
        input = prompt("Escribe el mensaje que añadir a la lista");
    } while (input == "");

    let nuevoMensaje = "<li>" + input + "</li>";
    galeria.innerHTML += nuevoMensaje;
}

function activarMensaje(clicIzquierdoEnMensajito) {
    const mensajito = clicIzquierdoEnMensajito.target;

    grande.textContent = mensajito.textContent;

    mensajitosActivos = galeria.querySelectorAll("li");
    mensajitosActivos.forEach(msj => msj.classList.remove("mensajitoActivo"));
    mensajito.classList.toggle("mensajitoActivo");
}

function eliminarMensaje(dobleClicEnMensajito) {
    const mensajito = dobleClicEnMensajito.target;

    grande.textContent = "";

    mensajito.remove();
}