/* =====================================================================
   SECCIÓN: RECURSOS — PROYECTOS DE INVESTIGACIÓN (TESIS)
   (sección independiente, con botón que redirige al repositorio DSpace)
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.investigacion = {
    html() {
        return `
        <section id="investigacion" class="seccion">
            <div class="contenedor">
                <button class="btn-volver reveal" onclick="mostrarSeccion('recursos')">
                    <i class="fas fa-arrow-left"></i> Volver
                </button>
                <div class="titulo-seccion reveal">
                    <span>Repositorio Académico</span>
                    <h2>Proyectos de Investigación (Tesis)</h2>
                    <div class="raya"></div>
                </div>
                <p class="recurso-intro reveal delay-1">
                    Trabajos de investigación elaborados como proyectos de titulación de los estudiantes pasantes
                    para la institución. Pulsa <strong>«Ver en repositorio»</strong> para consultarlos en el
                    Repositorio Digital de la Universidad Nacional de Loja.
                </p>
                <div class="lista-recursos" id="lista-investigacion"></div>
            </div>
        </section>`;
    },

    init() {
        const cont = document.getElementById("lista-investigacion");
        if (!cont) return;
        const datos = window.DATOS.INVESTIGACION;
        cont.innerHTML = datos.length
            ? datos.map(r => window.RecursoUI.tarjeta(r, {
                accion: { tipo: "enlace", url: r.enlace }
            })).join("")
            : '<p class="vacio">Aún no se han publicado proyectos en esta sección.</p>';
    }
};
