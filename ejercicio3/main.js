var cuadricula = document.getElementById("cuadricula");

window.onload = function() {
    crearCuadricula();

    const casillas = cuadricula.querySelectorAll("td");

    casillas.addEventListener("keypress", (pulsacion) => procesarTecla(pulsacion));
    casillas.addEventListener("dblclick", dobleClicEnCasilla => marcarCasilla(dobleClicEnCasilla));
}

function crearCuadricula() {
    // No he podido testear esto bien porque para que se vaya añadiendo más de 1 sola fila/columna en el bucle
    // tenía que añadir un argumento especial a insertAdjacentElement o appendChild que usé en el borrador de la práctica de buscaminas visual,
    // pero se me pasó apuntarlo en la chuleta
    //
    // Por tanto, el ejercicio entero lo he hecho prácticamente a ciegas

    let nuevaFila = document.createElement("tr");
    let nuevaColumna = document.createElement("td");

    for (let indiceFila = 0; indiceFila < 10; indiceFila++) {
        cuadricula.insertAdjacentElement("beforeend", nuevaFila);
        
        let filaActual = cuadricula.lastChild;

        for (let indiceColumna = 0; indiceColumna < 10; indiceColumna++) {
            filaActual.insertAdjacentElement("beforeend", nuevaColumna);
        }
    }

    // Se activa siempre la primera casilla
    activarCasillaInicial();
}

function activarCasillaInicial() {
    let primeraCasilla = cuadricula[0].firstChild;
    primeraCasilla.classList.toggle("activo");
}

function procesarTecla(pulsacion) {
    // WIP
    const casilla = pulsacion.target;

    if (pulsacion.key.toUpperCase() == "W" || pulsacion.key == "ArrowUp") {
        // ...
    } else if (pulsacion.key.toUpperCase() == "S" || pulsacion.key == "ArrowDown") {
        // ...
    } else if (pulsacion.key.toUpperCase() == "A" || pulsacion.key == "ArrowUp") {
        // ...
    } else if (pulsacion.key.toUpperCase() == "D" || pulsacion.key == "ArrowRight") {
        // ...
    }

    activarCasilla(casilla);
}

function marcarCasilla(dobleClicEnCasilla) {
    const casillaClicada = dobleClicEnCasilla.target;

    if (casillaClicada.classList.contains("activo")) {
        casillaClicada.classList.add("marcado");
        casillaClicada.classList.remove("activo");
    } else {
        alert("No se puede marcar una casilla no activa");
    }
}

function activarCasilla(casilla) {
    casillas = cuadricula.querySelectorAll("td");
    casillas.forEach(msj => msj.classList.remove("activo"));
    casilla.classList.toggle("activo");
}