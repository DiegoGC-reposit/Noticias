const contenedor = document.getElementById('contenedor-noticias');
const botonCargar = document.getElementById('btn-cargar');

async function obtenerNoticias() {
    contenedor.innerHTML = '<p class="mensaje">Buscando las últimas noticias...</p>';

    try {
        const respuesta = await fetch('https://newsapi.org/v2/top-headlines?country=mx&category=technology&apiKey=f037956a640b4f7fb6ec6df0126e68a4');
        const datos = await respuesta.json();

        if (datos.status === "ok") {
            renderizarNoticias(datos.articles);
        } else {
            throw new Error("Error en la carga");
        }
    } catch (error) {
        contenedor.innerHTML = `<p class="mensaje-error">Error: No se pudo conectar con el servidor.</p>`;
    }
}

function renderizarNoticias(articulos) {
    contenedor.innerHTML = '';

    articulos.forEach(noticia => {
        const card = document.createElement('div');
        card.className = 'noticia-card';

        card.innerHTML = `
            <img src="${noticia.urlToImage || 'https://via.placeholder.com/300x200?text=Sin+Imagen'}" alt="Noticia">
            <h3>${noticia.title}</h3>
            <p>${noticia.description || 'Sin descripción disponible.'}</p>
            <a href="${noticia.url}" target="_blank">Leer más</a>
        `;

        contenedor.appendChild(card);
    });
}

botonCargar.addEventListener('click', obtenerNoticias);
window.onload = obtenerNoticias;