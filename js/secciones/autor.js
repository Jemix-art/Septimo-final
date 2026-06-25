/* =====================================================================
   SECCIÓN: AUTOR  (tarjeta clásica: foto + texto)
   ---------------------------------------------------------------------
   · Foto del autor a la izquierda (imagen de muestra; reemplázala por
     IMG/foto-jordan.jpg cuando la tengas).
   · Logo de la UNL centrado en la parte superior del bloque de texto,
     justo sobre el título "Un aporte con gratitud".
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.autor = {
    html() {
        return `
        <section id="autor" class="seccion">
            <div class="contenedor">
                <div class="titulo-seccion reveal">
                    <span>Reconocimiento</span>
                    <h2>Autor del Proyecto</h2>
                    <div class="raya"></div>
                </div>

                <div class="autor-card reveal delay-1">
                    <!-- Foto del autor (imagen de muestra) -->
                    <div class="autor-foto">
                        <!-- Reemplaza el src por tu foto real: IMG/foto-jordan.jpg -->
                        <img src="IMG/autor-placeholder.jpg"
                             alt="Jordan Ariel Roman Paladines"
                             onerror="this.onerror=null;this.src='IMG/autor-placeholder.jpg'">
                        <div class="veil"></div>
                        <div class="pie-foto">
                            <strong>Jordan A. Roman P.</strong>
                            <small>Estudiante · UNL</small>
                        </div>
                    </div>

                    <!-- Texto con logo UNL centrado arriba -->
                    <div class="autor-texto">
                        <img class="logo-unl-top" src="IMG/logoins-circulo.png" alt="Universidad Nacional de Loja"
                             onerror="this.src='IMG/logoins.png'">
                        <h2>Un aporte con gratitud</h2>
                        <p class="sub-uni">Universidad Nacional de Loja</p>

                        <p>
                            Mi nombre es <strong>Jordan Ariel Roman Paladines</strong>, estudiante de la
                            <strong>Universidad Nacional de Loja</strong>. Durante los ciclos de mi carrera tuve la
                            oportunidad de realizar mis prácticas en la Unidad Educativa Fiscomisional «La Dolorosa»,
                            una experiencia que enriqueció profundamente mi formación profesional y humana.
                        </p>
                        <p>
                            Como muestra de agradecimiento por la cálida acogida que la institución brindó para la
                            realización de mis prácticas, dejo este recurso web a la comunidad educativa: un espacio
                            que reúne y organiza el trabajo de los estudiantes pasantes para que perdure y siga
                            sirviendo a quienes formen parte de esta noble institución.
                        </p>
                    </div>
                </div>
            </div>
        </section>`;
    }
};
