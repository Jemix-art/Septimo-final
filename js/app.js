/* =====================================================================
   APP — Orquestador principal  ·  U.E.F. "La Dolorosa"
   ---------------------------------------------------------------------
   · Inyecta cada sección (cada una vive en js/secciones/*.js)
   · Navegación SPA, header transparente/sólido, menú móvil
   · Modal del flip-book (Heyzine) con fondo difuminado
   · Fondo animado de partículas y animaciones de aparición (reveal)
   ===================================================================== */
(function () {
    "use strict";

    // Orden en que se montan las secciones
    const ORDEN = ["inicio", "proyectos", "proyecto-detalle", "institucion", "autor", "recursos", "preprofesionales", "vinculacion", "investigacion", "contacto"];

    // Preferencia de movimiento reducido (accesibilidad)
    const REDUCE_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.REDUCE_MOTION = REDUCE_MOTION;

    /* ============ MONTAJE DE SECCIONES ============ */
    function montarSecciones() {
        const app = document.getElementById("app");
        ORDEN.forEach(id => {
            const sec = window.SECCIONES[id];
            if (sec && sec.html) app.insertAdjacentHTML("beforeend", sec.html());
        });
        ORDEN.forEach(id => {
            const sec = window.SECCIONES[id];
            if (sec && sec.init) sec.init();
        });
    }

    /* ============ NAVEGACIÓN SPA ============ */
    function mostrarSeccion(id) {
        document.querySelectorAll(".seccion").forEach(s => s.classList.remove("activa"));
        const destino = document.getElementById(id);
        if (!destino) return;
        destino.classList.add("activa");

        document.querySelectorAll(".enlace-nav").forEach(n => n.classList.remove("activo"));
        document.querySelectorAll('[data-nav="' + id + '"]').forEach(n => n.classList.add("activo"));
        // Resaltar "Recursos" para el hub y sus 3 sub-secciones
        if (["recursos", "preprofesionales", "vinculacion", "investigacion"].includes(id)) {
            document.querySelectorAll('[data-nav="recursos"]').forEach(n => n.classList.add("activo"));
        }
        // Resaltar "Proyectos" cuando se ve la subpágina de detalle
        if (id === "proyecto-detalle") {
            document.querySelectorAll('[data-nav="proyectos"]').forEach(n => n.classList.add("activo"));
        }

        actualizarHeader();
        cerrarMenuMovil();
        window.scrollTo({ top: 0 });
        reactivarReveals(destino);
    }
    window.mostrarSeccion = mostrarSeccion;

    /* ============ HEADER TRANSPARENTE / SÓLIDO ============ */
    let header;
    let lineaVisiblePrev = false;   // estado anterior de la línea dorada
    let lineaTimer;
    function actualizarHeader() {
        if (!header) return;
        const inicio = document.getElementById("inicio");
        const inicioActivo = inicio && inicio.classList.contains("activa");
        const solido = !(inicioActivo && window.scrollY < 60);
        header.classList.toggle("solido", solido);
        header.classList.toggle("en-inicio", inicioActivo);
        // Marca en el body para limpiar las líneas doradas de los bordes en Inicio
        document.body.classList.toggle("inicio-activa", inicioActivo);

        // La línea dorada se muestra cuando el header es sólido (incluido el
        // cuerpo de Inicio al hacer scroll). En el hero (parte superior de
        // Inicio) el header es transparente, así que la línea se oculta con su
        // animación para que solo se vea el hero.
        const lineaVisible = solido;
        if (lineaVisible !== lineaVisiblePrev) {
            clearTimeout(lineaTimer);
            if (lineaVisible) {
                // APARECE → animación de apertura desde el centro hacia los lados
                header.classList.remove("linea-ocultando");
                header.classList.add("linea-visible");
            } else {
                // DESAPARECE → barrido de ocultación de izquierda a derecha
                header.classList.remove("linea-visible");
                header.classList.add("linea-ocultando");
                lineaTimer = setTimeout(() => header.classList.remove("linea-ocultando"), 550);
            }
            lineaVisiblePrev = lineaVisible;
        }
    }
    /* ============ BOTÓN VOLVER ARRIBA ============ */
    function actualizarIrArriba() {
        const btn = document.getElementById("ir-arriba");
        if (btn) btn.classList.toggle("visible", window.scrollY > 400);
    }

    window.addEventListener("scroll", () => { actualizarHeader(); actualizarIrArriba(); }, { passive: true });

    /* ============ MENÚ MÓVIL ============ */
    window.alternarMenuMovil = function () {
        const abierto = document.getElementById("menu-movil").classList.toggle("abierto");
        const btn = document.querySelector(".btn-menu");
        if (btn) btn.setAttribute("aria-expanded", abierto ? "true" : "false");
    };
    function cerrarMenuMovil() {
        const m = document.getElementById("menu-movil");
        if (m) m.classList.remove("abierto");
        const btn = document.querySelector(".btn-menu");
        if (btn) btn.setAttribute("aria-expanded", "false");
    }

    /* ============ MODAL (FLIP-BOOK HEYZINE) ============ */
    window.abrirModal = function (url, titulo) {
        const modal = document.getElementById("modal");
        document.getElementById("modal-iframe").src = url;
        document.getElementById("modal-titulo").textContent = titulo || "Recurso";
        modal.classList.add("abierto");
        document.body.style.overflow = "hidden";
    };
    window.cerrarModal = function () {
        const modal = document.getElementById("modal");
        modal.classList.remove("abierto");
        document.getElementById("modal-iframe").src = "";
        document.body.style.overflow = "";
    };

    /* ============ FONDO ANIMADO (CANVAS) ============ */
    function initFondo() {
        const canvas = document.getElementById("fondo-canvas");
        if (!canvas) return;
        if (REDUCE_MOTION) { canvas.style.display = "none"; return; } // accesibilidad
        const ctx = canvas.getContext("2d");
        let w, h, particulas = [];
        function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
        function P() { this.reset(true); }
        P.prototype.reset = function (ini) {
            this.x = Math.random() * w;
            this.y = ini ? Math.random() * h : -10;
            this.vx = Math.random() * 0.6 - 0.3;
            this.vy = Math.random() * 0.5 + 0.2;
            this.r = Math.random() * 2.5 + 1;
            this.a = Math.random() * 0.4 + 0.1;
            this.dorado = Math.random() > 0.5;
        };
        P.prototype.update = function () {
            this.x += this.vx + Math.sin(this.y * 0.01) * 0.2;
            this.y += this.vy;
            if (this.y > h + 10) this.reset(false);
        };
        P.prototype.draw = function () {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = this.dorado ? "rgba(201,162,75," + this.a + ")" : "rgba(44,97,147," + this.a + ")";
            ctx.fill();
        };
        function init() { particulas = []; const n = innerWidth < 600 ? 24 : 48; for (let i = 0; i < n; i++) particulas.push(new P()); }
        function loop() { ctx.clearRect(0, 0, w, h); particulas.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(loop); }
        addEventListener("resize", () => { resize(); init(); });
        resize(); init(); loop();
    }

    /* ============ REVEAL ============ */
    let observer;
    function initReveal() {
        observer = new IntersectionObserver(es => {
            es.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
        }, { threshold: 0.12 });
        document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    }
    function reactivarReveals(contenedor) {
        const els = contenedor.querySelectorAll(".reveal");
        els.forEach(el => { el.classList.remove("visible"); if (observer) observer.observe(el); });
        requestAnimationFrame(() => {
            els.forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.top < innerHeight && r.bottom > 0) el.classList.add("visible");
            });
        });
    }

    /* ============ INICIO ============ */
    document.addEventListener("DOMContentLoaded", () => {
        header = document.getElementById("encabezado");
        montarSecciones();
        initFondo();
        initReveal();
        actualizarHeader();

        // Cerrar modal al hacer clic fuera o con Escape
        const modal = document.getElementById("modal");
        if (modal) modal.addEventListener("click", e => { if (e.target === modal) window.cerrarModal(); });
        document.addEventListener("keydown", e => { if (e.key === "Escape") window.cerrarModal(); });
    });
})();
