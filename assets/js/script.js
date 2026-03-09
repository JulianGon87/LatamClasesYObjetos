const renderPropiedades = (propiedades, containerId, limite = propiedades.length) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    let htmlSnippet = '';
    const propALlamar = propiedades.slice(0, limite);

    for (let prop of propALlamar) {
        let smokeHtml = prop.smoke
            ? '<p class="text-success">Permitido fumar</p>'
            : '<p class="text-danger">No se permite fumar</p>';

        let petsHtml = prop.pets
            ? '<p class="text-success">Mascotas permitidas</p>'
            : '<p class="text-danger">No se permiten mascotas</p>';

        htmlSnippet += `
            <div class="card">
                <img src="${prop.src}" alt="${prop.nombre}">
                <div class="prop-data">
                    <h3>${prop.nombre}</h3>
                    <p>${prop.descripcion}</p>
                    <p><strong>Ubicación:</strong> ${prop.ubicacion}</p>
                    <p><strong>Habitaciones:</strong> ${prop.habitaciones}</p>
                    <p><strong>Costo:</strong> $${prop.costo}</p>
                    <hr>
                    ${smokeHtml}
                    ${petsHtml}
                </div>
            </div>
        `;
    }

    container.innerHTML = htmlSnippet;
}

document.addEventListener('DOMContentLoaded', () => {
    const ventaContainer = document.getElementById('venta-container');
    const alquilerContainer = document.getElementById('alquiler-container');

    const isIndex = ventaContainer && alquilerContainer;

    if (ventaContainer) {
        const maxVenta = isIndex ? 3 : propiedades_venta.length;
        renderPropiedades(propiedades_venta, 'venta-container', maxVenta);
    }

    if (alquilerContainer) {
        const maxAlquiler = isIndex ? 3 : propiedades_alquiler.length;
        renderPropiedades(propiedades_alquiler, 'alquiler-container', maxAlquiler);
    }
});
