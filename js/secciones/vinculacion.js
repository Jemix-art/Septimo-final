/* =====================================================================
   SECCIÓN: RECURSOS — PRÁCTICAS DE VINCULACIÓN CON LA SOCIEDAD
   (sección independiente, con botón que abre el flip-book en modal)
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.vinculacion = {
    html() {
        return `
        <section id="vinculacion" class="seccion">
            <div class="contenedor">
                <button class="btn-volver reveal" onclick="mostrarSeccion('recursos')">
                    <i class="fas fa-arrow-left"></i> Volver
                </button>
                <div class="titulo-seccion reveal">
                    <span>Repositorio Académico</span>
                    <h2>Vinculación con la Sociedad</h2>
                    <div class="raya"></div>
                </div>
                <p class="recurso-intro reveal delay-1">
                    Proyectos de vinculación ejecutados por estudiantes universitarios en beneficio de la comunidad
                    educativa. Cada tarjeta detalla el autor, su carrera, universidad y el nombre del proyecto;
                    pulsa <strong>«Ver recurso»</strong> para abrir el material en una ventana emergente.
                </p>
                <div class="lista-recursos" id="lista-vinculacion"></div>
            </div>
        </section>`;
    },

    init() {
        const cont = document.getElementById("lista-vinculacion");
        if (!cont) return;
        const datos = window.DATOS.VINCULACION;
        cont.innerHTML = datos.length
            ? datos.map(r => window.RecursoUI.tarjeta(r, {
                conProyecto: true,
                accion: { tipo: "modal", heyzine: r.heyzine }
            })).join("")
            : '<p class="vacio">Aún no se han publicado recursos en esta sección.</p>';
    }
};
