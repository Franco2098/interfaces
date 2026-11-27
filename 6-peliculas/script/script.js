const peliculas = ["tt0848228", "tt0110475", "tt0077869", "tt0287635", "tt0061884", "tt0462499", "tt7935784", "tt1475582"]

const titulo = document.getElementById("titulo")
const contenedorPelis = document.getElementById("contenedorPelis")

const parrafo = document.createElement("p")

peliculas.forEach(element => {
    const imagen = document.createElement("img")
    fetch(`http://www.omdbapi.com/?apikey=b46a13da&i=${element}`)
    .then(response => response.json())
    .then(data => {
        imagen.src = data.Poster
        imagen.addEventListener("click", function(){
            titulo.innerHTML = ""
            contenedorPelis.innerHTML = ""
            parrafo.innerHTML = data.Title
            contenedorPelis.appendChild(parrafo)

        })
        contenedorPelis.appendChild(imagen)
    })
    .catch(error => console.error("Error:", error));
    
});

