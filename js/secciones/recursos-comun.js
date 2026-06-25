/* =====================================================================
   RECURSOS — utilidades comunes para renderizar tarjetas de recurso
   (usado por preprofesionales.js, vinculacion.js e investigacion.js)
   ===================================================================== */
window.RecursoUI = (function () {

    // Inicial(es) para el avatar
    function iniciales(nombre) {
        return (nombre || "?").trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
    }

    /* Genera una tarjeta de recurso.
       opciones:
         conProyecto → muestra el nombre del proyecto de vinculación
         accion      → { tipo:'modal', heyzine:'...' }  ó  { tipo:'enlace', url:'...' }
    */
    function tarjeta(r, opciones) {
        opciones = opciones || {};
        let boton = "";
        if (opciones.accion && opciones.accion.tipo === "modal") {
            boton = '<button class="btn btn-oro" onclick="abrirModal(\'' + opciones.accion.heyzine +
                '\', \'' + (r.titulo || r.proyecto || "Recurso").replace(/'/g, "\\'") + '\')">' +
                '<i class="fas fa-book-open"></i> Ver recurso</button>';
        } else if (opciones.accion && opciones.accion.tipo === "enlace") {
            boton = '<a class="btn btn-azul" href="' + opciones.accion.url + '" target="_blank" rel="noopener">' +
                '<i class="fas fa-up-right-from-square"></i> Ver en repositorio</a>';
        }

        return (
            '<article class="recurso reveal">' +
            '<div class="cab">' +
            '<div class="av">' + iniciales(r.nombre) + '</div>' +
            '<div>' +
            '<h4>' + r.nombre + '</h4>' +
            (r.titulo ? '<span class="titulo-rec">' + r.titulo + '</span>' : '') +
            '</div>' +
            '</div>' +
            (opciones.conProyecto && r.proyecto
                ? '<span class="proyecto-tag"><i class="fas fa-diagram-project"></i> ' + r.proyecto + '</span>' : '') +
            '<ul class="datos">' +
            (r.ciclo ? '<li><i class="fas fa-layer-group"></i> ' + r.ciclo + '</li>' : '') +
            '<li><i class="fas fa-graduation-cap"></i> ' + r.carrera + '</li>' +
            '<li><i class="fas fa-university"></i> ' + r.universidad + '</li>' +
            '</ul>' +
            (r.descripcion ? '<p class="desc">' + r.descripcion + '</p>' : '') +
            '<div class="acciones">' + boton + '</div>' +
            '</article>'
        );
    }

    function lista(arr, opciones) {
        if (!arr || !arr.length) {
            return '<p class="vacio">Aún no se han publicado recursos en esta sección.</p>';
        }
        return arr.map(r => tarjeta(r, opciones)).join("");
    }

    return { tarjeta, lista };
})();
