const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

if (toggle && menu) {
    toggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
}

const tipo = document.getElementById("tipo");
const bloqueDinero = document.getElementById("opcDinero");
const bloqueTrabajo = document.getElementById("opcTrabajo");
const bloqueDifusion = document.getElementById("opcDifusion");

tipo.addEventListener("change", function () {

    bloqueDinero.classList.add("d-none");
    bloqueTrabajo.classList.add("d-none");
    bloqueDifusion.classList.add("d-none");

    limpiarCampos();

    if (tipo.value === "dinero") {
        bloqueDinero.classList.remove("d-none");
    } else if (tipo.value === "trabajo") {
        bloqueTrabajo.classList.remove("d-none");
    } else if (tipo.value === "difusion") {
        bloqueDifusion.classList.remove("d-none");
    }
});

function limpiarCampos() {
    const inputs = document.querySelectorAll(
        "#opcDinero input, #opcTrabajo input, #opcDifusion input, #opcDifusion select"
    );

    inputs.forEach(inp => inp.value = "");
}

const form = document.getElementById("formColaborar");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (tipo.value === "") {
        alert("Por favor seleccioná qué tipo de colaboración querés hacer.");
        return;
    }

    alert("¡Gracias por colaborar! Tus datos fueron enviados correctamente.");
    form.reset();

    bloqueDinero.classList.add("d-none");
    bloqueTrabajo.classList.add("d-none");
    bloqueDifusion.classList.add("d-none");
});
