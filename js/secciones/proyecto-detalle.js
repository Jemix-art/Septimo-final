/* =====================================================================
   SECCIÓN: DETALLE DE PROYECTO  (subpágina de "Proyectos")
   ---------------------------------------------------------------------
   Muestra la descripción de un tipo de proyecto con su imagen
   identificativa. Se rellena dinámicamente con verProyecto(id).
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES["proyecto-detalle"] = {
    html() {
        return `
        <section id="proyecto-detalle" class="seccion">
            <div class="contenedor">
                <button class="btn-volver" onclick="mostrarSeccion('proyectos')">
                    <i class="fas fa-arrow-left"></i> Volver a Proyectos
                </button>
                <article class="pd-card" id="pd-card"><!-- contenido por JS --></article>
            </div>
        </section>`;
    },

    init() { /* el contenido se genera al pulsar una tarjeta (verProyecto) */ },

    // Rellena la subpágina con los datos del proyecto seleccionado
    render(p) {
        const cont = document.getElementById("pd-card");
        if (!cont || !p) return;

        const parrafos = (p.descripcion || []).map(t => "<p>" + t + "</p>").join("");
        const destacados = (p.destacados || []).map(d =>
            '<div class="pd-dest">' +
                '<div class="ic"><i class="fas ' + d.icono + '"></i></div>' +
                '<h4>' + d.titulo + '</h4>' +
                '<p>' + d.texto + '</p>' +
            '</div>'
        ).join("");

        const btnRecursos = p.recursos
            ? '<button class="btn btn-oro" onclick="mostrarSeccion(\'' + p.recursos + '\')">' +
              '<i class="fas fa-folder-open"></i> Ver recursos relacionados</button>'
            : "";

        cont.innerHTML =
            '<div class="pd-banner" style="background-image:url(\'' + p.imagen + '\')">' +
                '<span class="pd-banner__overlay"></span>' +
                '<div class="pd-banner__inner">' +
                    '<span class="pd-etiqueta"><i class="fas ' + p.icono + '"></i> ' + p.etiqueta + '</span>' +
                    '<h2 class="pd-titulo">' + p.titulo + '</h2>' +
                    (p.subtitulo ? '<p class="pd-sub">' + p.subtitulo + '</p>' : "") +
                '</div>' +
            '</div>' +
            '<div class="pd-cuerpo">' +
                '<div class="pd-desc">' + parrafos + '</div>' +
                (destacados ? '<div class="pd-destacados">' + destacados + '</div>' : "") +
                '<div class="pd-acciones">' +
                    btnRecursos +
                    '<button class="btn btn-contorno" onclick="mostrarSeccion(\'proyectos\')">' +
                    '<i class="fas fa-diagram-project"></i> Otros proyectos</button>' +
                '</div>' +
            '</div>';
    }
};

/* Abre la subpágina de detalle del proyecto indicado por su id */
window.verProyecto = function (id) {
    const p = (window.DATOS.PROYECTOS || []).find(x => x.id === id);
    if (!p) return;
    window.SECCIONES["proyecto-detalle"].render(p);
    window.mostrarSeccion("proyecto-detalle");
};
