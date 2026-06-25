/* =====================================================================
   SECCIÓN: INSTITUCIÓN  (diseño fijo, limpio y atractivo)
   ---------------------------------------------------------------------
   Orden:  Logo  →  Misión y Visión  →  Niveles que oferta la institución
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.institucion = {
    html() {
        const niveles = [
            { i: "fa-baby",           t: "Inicial" },
            { i: "fa-shapes",         t: "Preparatoria" },
            { i: "fa-pencil",         t: "Básica Elemental" },
            { i: "fa-book",           t: "Básica Media" },
            { i: "fa-school",         t: "Básica Superior" },
            { i: "fa-graduation-cap", t: "Bachillerato" }
        ].map(n =>
            '<div class="nivel-item">' +
                '<span class="nivel-ic"><i class="fas ' + n.i + '"></i></span>' +
                '<span class="nivel-tx">' + n.t + '</span>' +
            '</div>'
        ).join("");

        return `
        <section id="institucion" class="seccion inst">
            <div class="contenedor inst-contenido">
                <!-- Logo institucional como cabecera -->
                <div class="inst-logo-top reveal">
                    <img src="IMG/logo-320.png" alt="Logo Unidad Educativa Fiscomisional La Dolorosa"
                         onerror="this.onerror=null;this.src='IMG/logo.png'">
                </div>
                <div class="titulo-seccion reveal">
                    <span>Nuestra Institución</span>
                    <h2>Unidad Educativa Fiscomisional «La Dolorosa»</h2>
                    <div class="raya"></div>
                </div>
                <p class="recurso-intro reveal delay-1">
                    Institución católica fiscomisional dirigida por la Diócesis de la Inmaculada Concepción
                    de Loja, comprometida con la formación integral, la excelencia académica y los valores del
                    Evangelio.
                </p>

                <!-- Misión y Visión -->
                <div class="mv-fijo">
                    <article class="mv-tarjeta reveal delay-1">
                        <div class="mv-cab"><span class="mv-ic"><i class="fas fa-bullseye"></i></span><h3>Misión</h3></div>
                        <p>
                            Somos una Institución Educativa Católica de carácter Fiscomisional, dirigida por la
                            Diócesis de la Inmaculada Concepción de Loja, orientada por los valores del Evangelio y
                            principios pedagógicos. Ofrecemos educación formal de calidad en todos los niveles, con
                            énfasis en el alto rendimiento académico, formando estudiantes responsables y
                            comprometidos con la defensa de la vida, la convivencia pacífica y el respeto por lo
                            diverso, para la transformación hacia una sociedad justa e inclusiva.
                        </p>
                    </article>

                    <article class="mv-tarjeta reveal delay-2">
                        <div class="mv-cab"><span class="mv-ic"><i class="fas fa-eye"></i></span><h3>Visión</h3></div>
                        <p>
                            Aspiramos, hacia el año 2027, a ser una institución líder en la formación integral de la
                            niñez y la juventud, fortaleciendo su desarrollo humano y formando hombres y mujeres
                            críticos, emprendedores, creativos e innovadores, con valores cristianos y defensores de
                            los derechos humanos y de la naturaleza; referente de calidad humana y excelencia
                            educativa, con un modelo que evangeliza desde el currículo.
                        </p>
                    </article>
                </div>

                <!-- Niveles que oferta -->
                <h3 class="inst-sub reveal">Niveles educativos que ofrecemos</h3>
                <div class="niveles-fila reveal delay-1">${niveles}</div>
            </div>
        </section>`;
    },

    /* Interactividad llamativa: efecto 3D (tilt) en las tarjetas "recorte"
       de Misión y Visión, siguiendo el cursor. Se desactiva si el usuario
       prefiere menos movimiento (accesibilidad). */
    init() {
        if (window.REDUCE_MOTION) return;
        const tarjetas = document.querySelectorAll("#institucion .mv-tarjeta");
        const MAX = 8; // grados máximos de inclinación
        tarjetas.forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;   // 0..1
                const py = (e.clientY - r.top) / r.height;   // 0..1
                const rotY = (px - 0.5) * (MAX * 2);
                const rotX = (0.5 - py) * (MAX * 2);
                card.style.transform =
                    "perspective(1100px) rotateX(" + rotX.toFixed(2) + "deg) rotateY(" +
                    rotY.toFixed(2) + "deg) translateY(-6px)";
            });
            card.addEventListener("mouseleave", () => { card.style.transform = ""; });
        });
    }
};
