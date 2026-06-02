const params = new URLSearchParams(window.location.search);
const nombre = params.get("nombre") || "usuario";
document.getElementById("saludoUsuario").textContent = `Bienvenido/a ${nombre}`;

let torneos = [];
const contenedor = document.getElementById("contenedorTorneos");

document.querySelector(".borde-verde button").addEventListener("click", () => {
    mostrarFormularioAlta();
});


function mostrarFormularioAlta() {

    const modal = document.createElement("div");
    modal.className = "modal";

    modal.innerHTML = `
        <div class="modal-content">
            <h2>Crear Torneo</h2>

            <label>Título</label>
            <input id="titulo">

            <label>Juego</label>
            <input id="juego">

            <label>Plataforma</label>
            <input id="plataforma">

            <label>Fecha</label>
            <input type="date" id="fecha">

            <label>Cupos</label>
            <input type="number" id="cupos">

            <label>Objetivo Solidario</label>
            <input id="solidario">

            <label>Reglas</label>
            <input id="reglas">

            <label>Premios</label>
            <input id="premios">

            <label>PDF (URL)</label>
            <input id="pdf">

            <label>Stream (URL)</label>
            <input id="stream">

            <button class="guardar">Guardar</button>
            <button class="cerrar">Cancelar</button>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".cerrar").onclick = () => modal.remove();

    modal.querySelector(".guardar").onclick = () => {
        const nuevo = {
            titulo: document.getElementById("titulo").value,
            juego: document.getElementById("juego").value,
            plataforma: document.getElementById("plataforma").value,
            fecha: document.getElementById("fecha").value,
            cupos: document.getElementById("cupos").value,
            solidario: document.getElementById("solidario").value,
            reglas: document.getElementById("reglas").value,
            premios: document.getElementById("premios").value,
            pdf: document.getElementById("pdf").value,
            stream: document.getElementById("stream").value
        };

        torneos.push(nuevo);
        mostrarTorneos();
        modal.remove();
    };
}

function mostrarTorneos() {
    contenedor.innerHTML = "";

    torneos.forEach((t, i) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "torneo";

        tarjeta.innerHTML = `
            <h3 class="campo">${t.titulo}</h3>
            <p><strong>Juego:</strong> <span class="campo">${t.juego}</span></p>
            <p><strong>Plataforma:</strong> <span class="campo">${t.plataforma}</span></p>
            <p><strong>Fecha:</strong> <span class="campo">${t.fecha}</span></p>
            <p><strong>Cupos:</strong> <span class="campo">${t.cupos}</span></p>
            <p><strong>Solidario:</strong> <span class="campo">${t.solidario}</span></p>
            <p><strong>Reglas:</strong> <span class="campo">${t.reglas}</span></p>
            <p><strong>Premios:</strong> <span class="campo">${t.premios}</span></p>

            <p><strong>Reglamento PDF:</strong> 
                <a href="${t.pdf}" target="_blank">${t.pdf || "No cargado"}</a>
            </p>

            <p><strong>Stream:</strong> 
                <a href="${t.stream}" target="_blank">${t.stream || "No cargado"}</a>
            </p>

            <button class="btnAccion editar">Editar</button>
            <button class="btnAccion eliminar">Eliminar</button>
        `;

        tarjeta.querySelector(".eliminar").onclick = () => {
            torneos.splice(i, 1);
            mostrarTorneos();
        };

        tarjeta.querySelector(".editar").onclick = () => {
            editarTorneo(i);
        };

        contenedor.appendChild(tarjeta);
    });
}

function editarTorneo(i) {
    const t = torneos[i];

    const modal = document.createElement("div");
    modal.className = "modal";

    modal.innerHTML = `
        <div class="modal-content">
            <h2>Editar Torneo</h2>

            <label>Título</label>
            <input id="titulo" value="${t.titulo}">

            <label>Juego</label>
            <input id="juego" value="${t.juego}">

            <label>Plataforma</label>
            <input id="plataforma" value="${t.plataforma}">

            <label>Fecha</label>
            <input type="date" id="fecha" value="${t.fecha}">

            <label>Cupos</label>
            <input type="number" id="cupos" value="${t.cupos}">

            <label>Objetivo Solidario</label>
            <input id="solidario" value="${t.solidario}">

            <label>Reglas</label>
            <input id="reglas" value="${t.reglas}">

            <label>Premios</label>
            <input id="premios" value="${t.premios}">

            <label>PDF</label>
            <input id="pdf" value="${t.pdf}">

            <label>Stream</label>
            <input id="stream" value="${t.stream}">

            <button class="guardar">Guardar Cambios</button>
            <button class="cerrar">Cancelar</button>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".cerrar").onclick = () => modal.remove();

    modal.querySelector(".guardar").onclick = () => {
        torneos[i] = {
            titulo: document.getElementById("titulo").value,
            juego: document.getElementById("juego").value,
            plataforma: document.getElementById("plataforma").value,
            fecha: document.getElementById("fecha").value,
            cupos: document.getElementById("cupos").value,
            solidario: document.getElementById("solidario").value,
            reglas: document.getElementById("reglas").value,
            premios: document.getElementById("premios").value,
            pdf: document.getElementById("pdf").value,
            stream: document.getElementById("stream").value
        };

        mostrarTorneos();
        modal.remove();
    };
}
