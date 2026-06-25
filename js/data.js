/* =====================================================================
   DATOS DEL SITIO — Unidad Educativa Fiscomisional "La Dolorosa"
   =====================================================================
   ÚNICO archivo que necesitas editar para cambiar el contenido.
   No se requiere tocar el HTML ni la lógica.

   IMÁGENES: las del carrusel y tarjetas están en IMG/. Para usar tus
   propias fotos, reemplaza el archivo en IMG/ manteniendo el mismo nombre
   (ej. IMG/portada1.jpg) o cambia la ruta en "imagen".
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. CARRUSEL DEL INICIO (5 imágenes)
--------------------------------------------------------------------- */
const SLIDES = [
    {
        imagen: "IMG/portada1.jpg",
        etiqueta: "Bienvenidos",
        titulo: "Unidad Educativa Fiscomisional «La Dolorosa»",
        texto: "Formación integral con valores cristianos, calidad académica y compromiso con la comunidad.",
        botones: [
            { texto: "Conoce la Institución", icono: "fa-building-columns", seccion: "institucion", estilo: "btn-oro" },
            { texto: "Ver Proyectos", icono: "fa-diagram-project", seccion: "proyectos", estilo: "btn-contorno" }
        ]
    },
    {
        imagen: "IMG/portada2.jpg",
        etiqueta: "Educación Católica",
        titulo: "Evangelizar desde el Currículo",
        texto: "Una propuesta educativa que une la fe, el conocimiento y la formación humana de niños y jóvenes.",
        botones: [{ texto: "Nuestra Misión", icono: "fa-bullseye", seccion: "institucion", estilo: "btn-oro" }]
    },
    {
        imagen: "IMG/portada3.jpg",
        etiqueta: "Vinculación Universitaria",
        titulo: "Prácticas que Transforman",
        texto: "Estudiantes universitarios aportan su talento a la institución mediante prácticas y proyectos de vinculación.",
        botones: [{ texto: "Ver Recursos", icono: "fa-folder-open", seccion: "preprofesionales", estilo: "btn-oro" }]
    },
    {
        imagen: "IMG/portada4.jpg",
        etiqueta: "Excelencia Educativa",
        titulo: "Líderes para el Futuro",
        texto: "Formamos personas críticas, creativas, emprendedoras y defensoras de los derechos humanos y de la naturaleza.",
        botones: [{ texto: "El Proyecto", icono: "fa-lightbulb", seccion: "proyectos", estilo: "btn-oro" }]
    },
    {
        imagen: "IMG/portada5.jpg",
        etiqueta: "Comunidad",
        titulo: "Un Legado Compartido",
        texto: "Recursos académicos elaborados por estudiantes pasantes como muestra de gratitud a la institución.",
        botones: [{ texto: "Conoce al Autor", icono: "fa-user-graduate", seccion: "autor", estilo: "btn-oro" }]
    }
];

/* ---------------------------------------------------------------------
   1b. PROYECTOS (subpáginas de detalle de la sección "Proyectos")
   ---------------------------------------------------------------------
   Cada tarjeta de la sección Proyectos abre una subpágina con la
   descripción de ese tipo de proyecto y su imagen identificativa.
   Campos:
     · id          → identificador interno (lo usa verProyecto)
     · etiqueta    → texto pequeño sobre el título (banner)
     · icono       → icono Font Awesome representativo
     · titulo      → título del proyecto
     · subtitulo   → frase corta bajo el título (banner)
     · imagen      → imagen que identifica el tipo de proyecto
     · descripcion → array de párrafos
     · destacados  → puntos clave (icono, titulo, texto)
     · recursos    → id de la sección de recursos relacionada
--------------------------------------------------------------------- */
const PROYECTOS = [
    {
        id: "preprofesionales",
        etiqueta: "Vinculación Universitaria",
        icono: "fa-chalkboard-user",
        titulo: "Prácticas Preprofesionales",
        subtitulo: "Futuros docentes que se forman sirviendo en las aulas de la institución.",
        imagen: "IMG/proy-preprofesionales.jpg",
        descripcion: [
            "Las prácticas preprofesionales son la etapa en la que los estudiantes universitarios de carreras de educación aplican, en un entorno real de aula, los conocimientos adquiridos durante su formación docente. La Unidad Educativa Fiscomisional «La Dolorosa» los recibe como un espacio de aprendizaje y servicio.",
            "Durante este proceso, los pasantes acompañan a docentes y estudiantes, planifican clases, diseñan fichas y elaboran recursos didácticos adaptados a las necesidades de cada nivel. Así fortalecen su vocación mientras dejan un aporte permanente para la institución.",
            "Cada recurso publicado en esta plataforma es fruto de ese compromiso: material académico de calidad, creado con dedicación y disponible para toda la comunidad educativa."
        ],
        destacados: [
            { icono: "fa-chalkboard-user", titulo: "Acompañamiento en aula", texto: "Los pasantes apoyan directamente la labor docente día a día." },
            { icono: "fa-file-pen", titulo: "Planificaciones y fichas", texto: "Diseño de instrumentos curriculares alineados al currículo nacional." },
            { icono: "fa-lightbulb", titulo: "Recursos didácticos", texto: "Materiales interactivos que enriquecen el proceso de enseñanza." }
        ],
        recursos: "preprofesionales"
    },
    {
        id: "vinculacion",
        etiqueta: "Compromiso con la Sociedad",
        icono: "fa-handshake-angle",
        titulo: "Vinculación con la Sociedad",
        subtitulo: "El conocimiento universitario al servicio de la comunidad educativa.",
        imagen: "IMG/proy-vinculacion.jpg",
        descripcion: [
            "Los proyectos de vinculación con la sociedad conectan a las universidades con las necesidades reales de la comunidad educativa de «La Dolorosa». Son iniciativas donde el conocimiento académico se pone al servicio del bien común.",
            "A través de propuestas como cuentos digitales interculturales, talleres y campañas, los estudiantes universitarios aportan soluciones creativas que rescatan la identidad local y fortalecen los valores de la institución.",
            "Estos proyectos demuestran que la educación trasciende el aula: se transforma en un compromiso compartido entre la universidad, la escuela y la sociedad."
        ],
        destacados: [
            { icono: "fa-handshake-angle", titulo: "Compromiso social", texto: "Respuestas concretas a necesidades reales de la comunidad." },
            { icono: "fa-book-open", titulo: "Identidad y cultura", texto: "Recursos que rescatan la memoria histórica y la interculturalidad." },
            { icono: "fa-users", titulo: "Trabajo colaborativo", texto: "Universidad, institución y comunidad unidas por un mismo fin." }
        ],
        recursos: "vinculacion"
    }
];

/* ---------------------------------------------------------------------
   2. PRÁCTICAS PREPROFESIONALES  (sin subsecciones)
   Campos: nombre, ciclo, carrera, universidad, titulo, descripcion, heyzine
   · "ciclo": ciclo que cursaba la persona al dejar el recurso.
   · "heyzine": enlace del flip-book; abre en ventana emergente (modal).
--------------------------------------------------------------------- */
const PREPROFESIONALES = [
    {
        nombre: "Ej.: María Pérez León",
        ciclo: "7.º Ciclo",
        carrera: "Pedagogía de las Ciencias Experimentales Informática",
        universidad: "Universidad Nacional de Loja",
        titulo: "Recurso didáctico interactivo de aula",
        descripcion: "Material elaborado y aplicado durante el desarrollo de las prácticas preprofesionales.",
        heyzine: "https://heyzine.com/flip-book/06eabdb25d.html"
    },
    {
        nombre: "Ej.: Juan Carlos Ramírez",
        ciclo: "8.º Ciclo",
        carrera: "Pedagogía de la Lengua y la Literatura",
        universidad: "Universidad Nacional de Loja",
        titulo: "Guía de comprensión lectora",
        descripcion: "Recurso orientado al fortalecimiento de la comprensión lectora en estudiantes.",
        heyzine: "https://heyzine.com/flip-book/06eabdb25d.html"
    },
    {
        nombre: "Ej.: María Pérez León",
        ciclo: "7.º Ciclo",
        carrera: "Pedagogía de las Ciencias Experimentales Informática",
        universidad: "Universidad Nacional de Loja",
        titulo: "Recurso didáctico interactivo de aula",
        descripcion: "Material elaborado y aplicado durante el desarrollo de las prácticas preprofesionales.",
        heyzine: "https://heyzine.com/flip-book/06eabdb25d.html"
    }
];

/* ---------------------------------------------------------------------
   3. PRÁCTICAS DE VINCULACIÓN CON LA SOCIEDAD  (sin subsecciones)
   Campos: nombre, ciclo, carrera, universidad, proyecto, descripcion, heyzine
--------------------------------------------------------------------- */
const VINCULACION = [
    {
        nombre: "Jordan Ariel Roman Paladines",
        ciclo: "Vinculación con la Sociedad",
        carrera: "Pedagogía de las Ciencias Experimentales Informática",
        universidad: "Universidad Nacional de Loja",
        proyecto: "Cuentos, costumbres, tradiciones y saberes para la interculturalidad",
        descripcion: "Cuento digital interactivo «Historia de la Iglesia de Chaguarpamba», que rescata la memoria histórica del cantón mediante la literatura infantil.",
        heyzine: "https://heyzine.com/flip-book/06eabdb25d.html"
    }
];

/* ---------------------------------------------------------------------
   4. PROYECTOS DE INVESTIGACIÓN / TESIS
   Campos: nombre, ciclo, carrera, universidad, titulo, descripcion, enlace
   · "enlace": redirige (nueva pestaña) al repositorio.
--------------------------------------------------------------------- */
const INVESTIGACION = [
    {
        nombre: "Jordan Ariel Roman Paladines",
        ciclo: "Proyecto de Titulación",
        carrera: "Pedagogía / carrera del autor",
        universidad: "Universidad Nacional de Loja",
        titulo: "Proyecto de investigación elaborado para la institución",
        descripcion: "Trabajo de titulación disponible en el Repositorio Digital Institucional (DSpace) de la UNL.",
        enlace: "https://dspace.unl.edu.ec/items/e2671ee0-6f6f-49c9-a08e-6da190f41791"
    }
];

/* ---------------------------------------------------------------------
   5. VALORES INSTITUCIONALES (recuadros del inicio)
--------------------------------------------------------------------- */
const VALORES = [
    { icono: "fa-clipboard-check", titulo: "Responsabilidad", texto: "Cumplir puntualmente con nuestras obligaciones escolares y ejercemos nuestros derechos." },
    { icono: "fa-scale-balanced", titulo: "Honestidad", texto: "Demostrar transparencia en todo nuestro accionar cotidiano." },
    { icono: "fa-hands-holding-circle", titulo: "Respeto", texto: "Cuidar y respetar la propiedad ajena e instalaciones de nuestra institución." },
    { icono: "fa-heart", titulo: "Amor", texto: "Valorar y respetar al ser humano y a la naturaleza como a nosotros mismos." },
    { icono: "fa-clock", titulo: "Puntualidad", texto: "Vincular al cumplimiento de los compromisos y responsabilidades dentro de la comunidad educativa." },
    { icono: "fa-people-roof", titulo: "Identidad", texto: "Pertenencia a la familia, institución, sociedad y el mundo." }
];

/* ---------------------------------------------------------------------
   6. CONTACTO  (⚠️ COMPLETAR CON LOS DATOS REALES DE LA INSTITUCIÓN)
   ---------------------------------------------------------------------
   Estos valores son de ejemplo. Reemplázalos por los datos oficiales.
   "mapa" es la consulta que se muestra en Google Maps embebido.
--------------------------------------------------------------------- */
const CONTACTO = {
    direccion: "Loja, Ecuador",
    telefono: "(07) 000 0000",
    email: "info@ladolorosa.edu.ec",
    horario: "Lunes a Viernes · 07:00 – 14:00",
    mapa: "Unidad Educativa Fiscomisional La Dolorosa, Loja, Ecuador",
    redes: {
        instagram: "#",
        facebook: "#",
        x: "#",
        youtube: "#",
        linkedin: "#"
    }
};

/* No modificar: exponer datos a la aplicación. */
window.DATOS = { SLIDES, PROYECTOS, PREPROFESIONALES, VINCULACION, INVESTIGACION, VALORES, CONTACTO };
