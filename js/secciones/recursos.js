/* =====================================================================
   SECCIÓN: RECURSOS (ANTESECCIÓN / HUB)
   ---------------------------------------------------------------------
   Punto de entrada a las tres categorías de recursos. Al pulsar una
   tarjeta se redirige a la sección correspondiente.
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.recursos = {
    html() {
        const cats = [
            {
                id: "preprofesionales", icono: "fa-chalkboard-user", color: "azul",
                bg: "IMG/rec-preprofesionales.jpg",
                titulo: "Prácticas Preprofesionales",
                texto: "Recursos didácticos elaborados por estudiantes pasantes durante sus prácticas en el aula."
            },
            {
                id: "vinculacion", icono: "fa-handshake-angle", color: "oro",
                bg: "IMG/rec-vinculacion.jpg",
                titulo: "Vinculación con la Sociedad",
                texto: "Proyectos universitarios ejecutados en beneficio de la comunidad educativa."
            },
            {
                id: "investigacion", icono: "fa-flask", color: "azul",
                bg: "IMG/rec-investigacion.jpg",
                titulo: "Proyectos de Investigación",
                texto: "Trabajos de titulación (tesis) elaborados para la institución, alojados en el repositorio de la UNL."
            }
        ];

        const tarjetas = cats.map((c, i) =>
            '<button class="cover-card reveal delay-' + (i + 1) + '" ' +
                'style="background-image:url(\'' + c.bg + '\')" onclick="mostrarSeccion(\'' + c.id + '\')" ' +
                'aria-label="Ingresar a ' + c.titulo + '">' +
                '<span class="cover-card__overlay"></span>' +
                '<div class="cover-card__content">' +
                    '<div class="cover-card__icon"><i class="fas ' + c.icono + '"></i></div>' +
                    '<h3 class="cover-card__title">' + c.titulo + '</h3>' +
                    '<p class="cover-card__excerpt">' + c.texto + '</p>' +
                    '<span class="cover-card__cta">Ingresar <i class="fas fa-arrow-right"></i></span>' +
                '</div>' +
            '</button>'
        ).join("");

        return `
        <section id="recursos" class="seccion">
            <div class="contenedor">
                <div class="titulo-seccion reveal">
                    <span>Repositorio Académico</span>
                    <h2>Recursos</h2>
                    <div class="raya"></div>
                </div>
                <p class="recurso-intro reveal delay-1">
                    Explora las tres categorías de recursos elaborados por los estudiantes pasantes para la
                    Unidad Educativa Fiscomisional «La Dolorosa». Selecciona una categoría para acceder a su contenido.
                </p>
                <div class="cat-grid">${tarjetas}</div>
            </div>
        </section>`;
    }
};
