/* =====================================================================
   SECCIÓN: CONTACTO
   ---------------------------------------------------------------------
   Datos de contacto + mapa embebido. La información se edita en data.js
   (objeto CONTACTO).
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.contacto = {
    html() {
        const c = (window.DATOS && window.DATOS.CONTACTO) || {};
        const mapaSrc = "https://www.google.com/maps?q=" +
            encodeURIComponent(c.mapa || "Loja, Ecuador") + "&output=embed";

        const item = (icono, titulo, valor, href) => {
            const cuerpo = href
                ? '<a href="' + href + '">' + valor + '</a>'
                : valor;
            return (
                '<div class="contacto-item reveal">' +
                    '<span class="contacto-ic"><i class="fas ' + icono + '"></i></span>' +
                    '<div><strong>' + titulo + '</strong><span>' + cuerpo + '</span></div>' +
                '</div>'
            );
        };

        return `
        <section id="contacto" class="seccion">
            <div class="contenedor">
                <div class="titulo-seccion reveal">
                    <span>Estamos para servirte</span>
                    <h2>Contacto</h2>
                    <div class="raya"></div>
                </div>

                <div class="contacto-grid">
                    <div class="contacto-datos">
                        ${item("fa-location-dot", "Dirección", c.direccion || "Loja, Ecuador")}
                        ${item("fa-phone", "Teléfono", c.telefono || "—", c.telefono ? "tel:" + c.telefono.replace(/\s/g, "") : "")}
                        ${item("fa-envelope", "Correo electrónico", c.email || "—", c.email ? "mailto:" + c.email : "")}
                        ${item("fa-clock", "Horario de atención", c.horario || "—")}

                        <div class="contacto-redes reveal delay-1">
                            <a href="${(c.redes && c.redes.instagram) || "#"}" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="${(c.redes && c.redes.facebook) || "#"}" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="${(c.redes && c.redes.x) || "#"}" aria-label="X"><i class="fab fa-x-twitter"></i></a>
                            <a href="${(c.redes && c.redes.youtube) || "#"}" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                            <a href="${(c.redes && c.redes.linkedin) || "#"}" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>

                    <div class="contacto-mapa reveal delay-1">
                        <iframe src="${mapaSrc}" title="Ubicación en el mapa"
                                loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                                allowfullscreen></iframe>
                    </div>
                </div>
            </div>
        </section>`;
    }
};
