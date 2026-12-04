// Cambiar entre tema claro y oscuro
const boton = document.getElementById("boton-tema");

function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    boton.textContent = tema === "oscuro" ? "☀️" : "🌙";
}

let guardado = "claro";
try { guardado = localStorage.getItem("tema") || "claro"; } catch (e) {}
aplicarTema(guardado);

boton.addEventListener("click", function () {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    aplicarTema(nuevo);
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
});

// Visor: abre los proyectos sin salir del portafolio
const proyectos = [
    ["deporte-bootstrap", "Proyecto One Page"],
    ["tailwind-ejercicios", "Guía de introducción a Tailwind"],
    ["grid-flex", "Actividad CSS Grid y Flex"],
    ["ecovida", "Aprendizaje sitio web"],
    ["hotel", "Actividad de aprendizaje One Page"],
    ["desempeno", "Actividad de desempeño"]
];

const visor = document.createElement("div");
visor.className = "visor";
visor.hidden = true;
visor.innerHTML = `
    <div class="visor-barra">
        <button type="button" class="boton" data-accion="volver">← Volver al portafolio</button>
        <strong></strong>
        <div>
            <button type="button" class="boton" data-accion="anterior">‹ Anterior</button>
            <button type="button" class="boton" data-accion="siguiente">Siguiente ›</button>
        </div>
    </div>
    <iframe title="Vista del proyecto"></iframe>`;
document.body.appendChild(visor);

const marco = visor.querySelector("iframe");
let actual = 0;

function mostrar(indice) {
    actual = (indice + proyectos.length) % proyectos.length;
    const [carpeta, nombre] = proyectos[actual];
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    visor.querySelector("strong").textContent = nombre + " (" + (actual + 1) + " de " + proyectos.length + ")";
    // replace evita llenar el historial del navegador
    marco.contentWindow.location.replace(new URL("proyectos/" + carpeta + "/index.html", location.href).href);
}

function cerrar() {
    visor.hidden = true;
    document.body.style.overflow = "";
    marco.contentWindow.location.replace("about:blank");
}

document.querySelectorAll('a[href^="proyectos/"]').forEach(function (enlace) {
    enlace.addEventListener("click", function (evento) {
        evento.preventDefault();
        const carpeta = enlace.getAttribute("href").split("/")[1];
        mostrar(proyectos.findIndex(p => p[0] === carpeta));
    });
});

visor.addEventListener("click", function (evento) {
    const accion = evento.target.dataset.accion;
    if (accion === "volver") cerrar();
    if (accion === "anterior") mostrar(actual - 1);
    if (accion === "siguiente") mostrar(actual + 1);
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !visor.hidden) cerrar();
});
