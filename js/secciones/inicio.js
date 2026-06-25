/* =====================================================================
   SECCIÓN: INICIO  (Hero + carrusel a pantalla completa)
   ===================================================================== */
window.SECCIONES = window.SECCIONES || {};

window.SECCIONES.inicio = {
    html() {
        return `
        <section id="inicio" class="seccion activa">
            <div class="hero">
                <div class="carrusel" id="carrusel"><!-- slides por JS --></div>
                <div class="hero-contenido contenedor" id="hero-contenido"><!-- textos por JS --></div>
                <button class="carrusel-btn prev" id="btn-prev" aria-label="Anterior"><i class="fas fa-chevron-left"></i></button>
                <button class="carrusel-btn next" id="btn-next" aria-label="Siguiente"><i class="fas fa-chevron-right"></i></button>
                <div class="indicadores" id="indicadores"></div>
                <button class="scroll-hint" onclick="document.querySelector('.intro-inicio').scrollIntoView({behavior:'smooth'})" aria-label="Bajar"><i class="fas fa-chevron-down"></i></button>
            </div>

            <!-- ===== Antesección introductoria + valores ===== -->
            <div class="intro-inicio">
                <div class="contenedor">
                    <div class="titulo-seccion reveal">
                        <span>Bienvenidos</span>
                        <h2>Una comunidad educativa con valores</h2>
                        <div class="raya"></div>
                    </div>
                    <p class="intro-texto reveal delay-1">
                        La <strong>Unidad Educativa Fiscomisional «La Dolorosa»</strong> es una institución católica
                        comprometida con la formación integral de niños y jóvenes. Unimos la fe, el conocimiento y los
                        valores humanos para construir una comunidad solidaria, responsable y orgullosa de su identidad.
                        Estos son los principios que guían cada día nuestro quehacer educativo:
                    </p>

                    <div class="valores-grid" id="valores-grid"><!-- recuadros por JS --></div>
                </div>
            </div>
        </section>`;
    },

    init() {
        const carrusel = document.getElementById("carrusel");
        const contTexto = document.getElementById("hero-contenido");
        const indicadores = document.getElementById("indicadores");
        if (!carrusel) return;

        const degradados = [
            "linear-gradient(135deg,#2c6193,#112b45)",
            "linear-gradient(135deg,#1f4468,#112b45)",
            "linear-gradient(135deg,#5b91c0,#1f4468)",
            "linear-gradient(135deg,#112b45,#2c6193)",
            "linear-gradient(135deg,#1f4468,#5b91c0)"
        ];

        window.DATOS.SLIDES.forEach((s, i) => {
            const slide = document.createElement("div");
            slide.className = "slide" + (i === 0 ? " activa" : "");
            const fondo = document.createElement("div");
            fondo.className = "img-fondo";
            // Usar SOLO la propiedad longhand background-image (gradiente de
            // reserva). La shorthand "background" reseteaba background-size y
            // background-position, anulando el encuadre "cover" del CSS.
            fondo.style.backgroundColor = "var(--azul-900)";
            fondo.style.backgroundImage = degradados[i % degradados.length];
            const img = new Image();
            img.onload = () => { fondo.style.backgroundImage = "url('" + s.imagen + "')"; };
            img.src = s.imagen;
            slide.appendChild(fondo);
            carrusel.appendChild(slide);

            const t = document.createElement("div");
            t.className = "slide-texto" + (i === 0 ? " activa" : "");
            t.innerHTML =
                '<span class="etiqueta">' + s.etiqueta + "</span>" +
                "<h2>" + s.titulo + "</h2>" +
                "<p>" + s.texto + "</p>" +
                '<div class="hero-botones">' +
                (s.botones || []).map(b =>
                    '<button class="btn ' + b.estilo + '" onclick="mostrarSeccion(\'' + b.seccion + '\')">' +
                    '<i class="fas ' + b.icono + '"></i> ' + b.texto + "</button>"
                ).join(" ") +
                "</div>";
            contTexto.appendChild(t);

            const ind = document.createElement("button");
            ind.className = i === 0 ? "activo" : "";
            ind.addEventListener("click", () => irA(i));
            indicadores.appendChild(ind);
        });

        const slides = carrusel.querySelectorAll(".slide");
        const textos = contTexto.querySelectorAll(".slide-texto");
        const inds = indicadores.querySelectorAll("button");
        const hero = carrusel.closest(".hero");
        const autoOK = !window.REDUCE_MOTION;   // no auto-avanza si el usuario pidió menos movimiento
        let actual = 0, timer, pausado = false;

        function irA(n) {
            slides[actual].classList.remove("activa");
            textos[actual].classList.remove("activa");
            inds[actual].classList.remove("activo");
            actual = (n + slides.length) % slides.length;
            slides[actual].classList.add("activa");
            textos[actual].classList.add("activa");
            inds[actual].classList.add("activo");
            reiniciar();
        }
        function reiniciar() {
            clearInterval(timer);
            if (autoOK && !pausado) timer = setInterval(() => irA(actual + 1), 6000);
        }

        document.getElementById("btn-prev").addEventListener("click", () => irA(actual - 1));
        document.getElementById("btn-next").addEventListener("click", () => irA(actual + 1));

        // Pausa al pasar el cursor
        if (hero) {
            hero.addEventListener("mouseenter", () => { pausado = true; clearInterval(timer); });
            hero.addEventListener("mouseleave", () => { pausado = false; reiniciar(); });
        }
        // Pausa cuando la pestaña no está visible (ahorra recursos)
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) clearInterval(timer); else reiniciar();
        });
        // Navegación por teclado (solo cuando Inicio está activo)
        document.addEventListener("keydown", (e) => {
            const inicioActivo = document.getElementById("inicio").classList.contains("activa");
            if (!inicioActivo) return;
            if (e.key === "ArrowLeft") irA(actual - 1);
            if (e.key === "ArrowRight") irA(actual + 1);
        });
        // Gestos táctiles (swipe)
        let x0 = null;
        carrusel.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
        carrusel.addEventListener("touchend", (e) => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 50) irA(actual + (dx < 0 ? 1 : -1));
            x0 = null;
        }, { passive: true });

        reiniciar();

        // Recuadros de valores institucionales
        const grid = document.getElementById("valores-grid");
        if (grid) {
            grid.innerHTML = window.DATOS.VALORES.map((v, i) =>
                '<article class="valor-card reveal delay-' + ((i % 3) + 1) + '">' +
                    '<div class="valor-icono"><i class="fas ' + v.icono + '"></i></div>' +
                    '<h3>' + v.titulo + '</h3>' +
                    '<p>' + v.texto + '</p>' +
                '</article>'
            ).join("");
        }
    }
};
