/* =====================================================================
   SECCIÓN: PROYECTOS
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.proyectos = {
    html() {
        return `
        <section id="proyectos" class="seccion">
            <div class="contenedor">
                <div class="titulo-seccion reveal">
                    <span>Vinculación Universitaria</span>
                    <h2>Nuestros Proyectos</h2>
                    <div class="raya"></div>
                </div>

                <p class="intro-proyecto reveal delay-1">
                    La Unidad Educativa Fiscomisional «La Dolorosa» abre sus puertas a estudiantes universitarios
                    que desarrollan sus <strong>prácticas preprofesionales</strong> y proyectos de
                    <strong>vinculación con la sociedad</strong>. Esta colaboración fortalece la formación de los
                    futuros profesionales y, a la vez, aporta recursos académicos de valor para la institución.
                </p>

                <div class="grid-2">
                    <button class="cover-card reveal delay-1"
                            style="background-image:url('IMG/proy-preprofesionales.jpg')"
                            onclick="verProyecto('preprofesionales')"
                            aria-label="Ver detalle de Prácticas Preprofesionales">
                        <span class="cover-card__overlay"></span>
                        <div class="cover-card__content">
                            <div class="cover-card__icon"><i class="fas fa-chalkboard-user"></i></div>
                            <h3 class="cover-card__title">Prácticas Preprofesionales</h3>
                            <p class="cover-card__excerpt">
                                Los estudiantes universitarios cumplen sus horas prácticas dentro de las aulas,
                                elaborando fichas, planificaciones y recursos didácticos que quedan como aporte
                                permanente para la institución.
                            </p>
                            <span class="cover-card__cta">Ver proyecto <i class="fas fa-arrow-right"></i></span>
                        </div>
                    </button>

                    <button class="cover-card reveal delay-2"
                            style="background-image:url('IMG/proy-vinculacion.jpg')"
                            onclick="verProyecto('vinculacion')"
                            aria-label="Ver detalle de Vinculación con la Sociedad">
                        <span class="cover-card__overlay"></span>
                        <div class="cover-card__content">
                            <div class="cover-card__icon"><i class="fas fa-handshake-angle"></i></div>
                            <h3 class="cover-card__title">Vinculación con la Sociedad</h3>
                            <p class="cover-card__excerpt">
                                A través de proyectos de vinculación, los estudiantes y sus universidades ejecutan
                                iniciativas que responden a necesidades reales de la comunidad educativa, integrando
                                el conocimiento académico con el servicio social.
                            </p>
                            <span class="cover-card__cta">Ver proyecto <i class="fas fa-arrow-right"></i></span>
                        </div>
                    </button>
                </div>
            </div>
        </section>`;
    }
};
