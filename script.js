const boton = document.getElementById("boton_titulo");

boton.addEventListener("click", function() {
    document.getElementById("carta").scrollIntoView({
        behavior: "smooth"
    });
});