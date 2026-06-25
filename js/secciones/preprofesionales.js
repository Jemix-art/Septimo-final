/* =====================================================================
   SECCIÓN: RECURSOS — PRÁCTICAS PREPROFESIONALES
   (sección independiente, con botón que abre el flip-book en modal)
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.preprofesionales = {
    html() {
        return `
        <section id="preprofesionales" class="seccion">
            <div class="contenedor">
                <button class="btn-volver reveal" onclick="mostrarSeccion('recursos')">
                    <i class="fas fa-arrow-left"></i> Volver
                </button>
                <div class="titulo-seccion reveal">
                    <span>Repositorio Académico</span>
                    <h2>Prácticas Preprofesionales</h2>
                    <div class="raya"></div>
                </div>
                <p class="recurso-intro reveal delay-1">
                    Recursos didácticos elaborados por los estudiantes pasantes durante el desarrollo de sus
                    prácticas preprofesionales en la institución. Cada tarjeta indica el ciclo, la carrera y la
                    universidad de su autor; pulsa <strong>«Ver recurso»</strong> para abrirlo sin salir de la página.
                </p>
                <div class="lista-recursos" id="lista-preprofesionales"></div>
            </div>
        </section>`;
    },

    init() {
        const cont = document.getElementById("lista-preprofesionales");
        if (!cont) return;
        const datos = window.DATOS.PREPROFESIONALES;
        cont.innerHTML = datos.length
            ? datos.map(r => window.RecursoUI.tarjeta(r, { accion: { tipo: "modal", heyzine: r.heyzine } })).join("")
            : '<p class="vacio">Aún no se han publicado recursos en esta sección.</p>';
    }
};
