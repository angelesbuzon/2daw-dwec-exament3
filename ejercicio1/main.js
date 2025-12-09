window.onload = function() {
    const boton = document.getElementById("boton");
    boton.addEventListener("click", clicIzquierdoEnBoton => cambiarTema(clicIzquierdoEnBoton))
}

function cambiarTema(clicIzquierdoEnBoton) {
    const body = document.body;
    if (!body.classList.contains("tema1")
    && !body.classList.contains("tema2")
    && !body.classList.contains("tema3")) {
        body.classList.add("tema1");
    } else if (body.classList.contains("tema1")) {
        body.classList.remove("tema1");
        body.classList.add("tema2");
    } else if (body.classList.contains("tema2")) {
        body.classList.remove("tema2");
        body.classList.add("tema3");
    } else if (body.classList.contains("tema3")) {
        body.classList.remove("tema3");
        body.classList.add("tema1");
    }
}