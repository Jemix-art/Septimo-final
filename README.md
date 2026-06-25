# Unidad Educativa Fiscomisional «La Dolorosa» — Sitio Institucional

Sitio web institucional de una sola página (SPA) en HTML, CSS y JavaScript puro
(sin dependencias de build). **Cada sección vive en su propio archivo**, lo que hace
el código fácil de mantener y escalar. La paleta de colores está basada en el logo
institucional (azul marino + dorado).

## 📁 Estructura del proyecto

```
PROYECTO FINAL/
├── index.html                 → Cascarón: header, modal, footer y carga de scripts
├── css/
│   └── styles.css             → Todos los estilos y animaciones
├── js/
│   ├── data.js                → ⭐ DATOS EDITABLES (carrusel, recursos, contacto)
│   ├── app.js                 → Orquestador: navegación, header, modal, fondo, a11y
│   └── secciones/             → UNA SECCIÓN POR ARCHIVO
│       ├── inicio.js          → Hero + carrusel + valores
│       ├── proyectos.js       → Tarjetas de proyectos (cover-cards)
│       ├── institucion.js     → Logo, misión, visión, niveles
│       ├── autor.js           → Tarjeta del autor
│       ├── recursos.js        → Antesección (hub) de recursos
│       ├── recursos-comun.js  → Utilidad para dibujar tarjetas de recurso
│       ├── preprofesionales.js→ Recursos: Prácticas Preprofesionales
│       ├── vinculacion.js     → Recursos: Vinculación con la Sociedad
│       ├── investigacion.js   → Recursos: Proyectos de Investigación (Tesis)
│       └── contacto.js        → Contacto + mapa
├── IMG/
│   ├── logo.png / logo-320.png / favicon.png   → Logo institucional (+ optimizados)
│   ├── logoins.png / logoins-circulo.png       → Logo UNL (+ recorte circular)
│   ├── portada1..5.jpg                          → Imágenes del carrusel
│   ├── proy-*.jpg / rec-*.jpg                   → Fondos de las tarjetas
│   └── autor-placeholder.jpg                    → Marcador de foto del autor
└── README.md
```

## ✏️ Cómo modificar el contenido

**Casi todo el contenido editable está en `js/data.js`** (no hace falta tocar el HTML).

### Carrusel del inicio
Edita el arreglo `SLIDES`. Para cambiar una imagen, reemplaza el archivo en `IMG/`
manteniendo el nombre (ej. `IMG/portada1.jpg`) o cambia la ruta en `imagen`.
Si una imagen falla, se muestra un degradado de respaldo.

### Datos de contacto  ⚠️
Edita el objeto `CONTACTO` en `js/data.js` con la **información oficial real**
(dirección, teléfono, correo, horario, redes y la consulta del mapa). Los valores
actuales son de ejemplo.

### Recursos de estudiantes
- **Prácticas Preprofesionales** → arreglo `PREPROFESIONALES`
  - Campos: `nombre`, `ciclo`, `carrera`, `universidad`, `titulo`, `descripcion`, `heyzine`
  - El botón «Ver recurso» abre el enlace `heyzine` en una **ventana emergente** (modal).
- **Vinculación con la Sociedad** → arreglo `VINCULACION`
  - Campos: los anteriores + `proyecto` (nombre del proyecto de vinculación).
- **Proyectos de Investigación (Tesis)** → arreglo `INVESTIGACION`
  - El botón «Ver en repositorio» abre el `enlace` (DSpace de la UNL) en una pestaña nueva.

### Foto del autor
La sección Autor usa `IMG/autor-placeholder.jpg`. Coloca tu foto real en `IMG/`
(ej. `IMG/foto-jordan.jpg`) y cambia el `src` en `js/secciones/autor.js`.

### Agregar una sección nueva
1. Crea `js/secciones/mi-seccion.js` con `window.SECCIONES.miSeccion = { html(){...}, init(){...} }`.
2. Inclúyela en `index.html` con un `<script>`.
3. Añade su `id` al arreglo `ORDEN` en `js/app.js`.

## ▶️ Cómo verlo
Por las rutas relativas, conviene servirlo con un servidor local:

```bash
python -m http.server 8000
```
y abrir <http://localhost:8000>. (También funciona abriendo `index.html` directamente.)

## 🧩 Secciones
- **Inicio** — carrusel a pantalla completa (autoavance, teclado, gestos, pausa al pasar el cursor) + valores institucionales.
- **Proyectos** — prácticas preprofesionales y vinculación como tarjetas con foto.
- **Institución** — logo, misión, visión y niveles educativos.
- **Autor** — Jordan Ariel Roman Paladines (UNL): foto + logo UNL sobre el texto.
- **Recursos** — antesección + Prácticas Preprofesionales / Vinculación / Investigación.
- **Contacto** — datos institucionales y mapa.

## ♿ Calidad y accesibilidad
- Metadatos SEO y Open Graph para compartir en redes.
- Respeta `prefers-reduced-motion` (desactiva animaciones y autoavance).
- Navegación por teclado con foco visible; `aria-label` / `aria-expanded` en controles.
- Imágenes y logo optimizados; favicon ligero; botón «volver arriba».
