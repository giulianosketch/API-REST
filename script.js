// Variable para almacenar la información de forma local y optimizar el servicio 
let peliculasLocal = null;

/**
 * Función que obtiene las películas del endpoint.
 * Solo realiza la petición la primera vez que se invoca.
 */
async function obtenerPeliculas() {
    if (peliculasLocal !== null) {
        console.log("Cargando información desde almacenamiento local..."); // 
        return peliculasLocal;
    }

    console.log("Realizando petición al servicio web por primera vez..."); // 
    try {
        // Nota: Si el endpoint original no responde, se recomienda usar el oficial:
        // https://ghibliapi.vercel.app/films
        const response = await fetch('https://ghibliapi.vercel.app/films'); 
        peliculasLocal = await response.json();
        return peliculasLocal;
    } catch (error) {
        console.error("Error al obtener datos:", error);
    }
}

// 1. Listar títulos y directores [cite: 340]
async function listarTituloDirector() {
    const films = await obtenerPeliculas();
    console.log("--- Títulos y Directores ---");
    films.forEach(f => console.log(`Título: ${f.title} | Director: ${f.director}`));
}

// 2. Listar títulos y años de lanzamiento [cite: 341]
async function listarTituloAnio() {
    const films = await obtenerPeliculas();
    console.log("--- Títulos y Años ---");
    films.forEach(f => console.log(`Título: ${f.title} | Año: ${f.release_date}`));
}

// 3. Listar títulos y descripciones [cite: 342]
async function listarTituloDescripcion() {
    const films = await obtenerPeliculas();
    console.log("--- Títulos y Descripciones ---");
    films.forEach(f => console.log(`Título: ${f.title}\nDescripción: ${f.description}\n---`));
}

// 4. Listar el ID de cada película [cite: 343]
async function listarID() {
    const films = await obtenerPeliculas();
    console.log("--- IDs de Películas ---");
    films.forEach(f => console.log(`ID: ${f.id} | Película: ${f.title}`));
}