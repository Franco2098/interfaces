const videos = [
    {
        id : "tt0287635",
        video : "JRDRRhRQc0M"
    },
    {
        id : "tt0848228",
        video: "eOrNdBpGMv8"
    },
    {
        id : "tt0110475",
        video: "LZl69yk5lEY"
    },
    {
        id : "tt0077869",
        video: "V75dMMIW2B4"
    },
    {
        id : "tt0061884",
        video: "sP64HxZuXFQ"
    },
    {
        id : "tt0462499",
        video: "oXngES_l_HQ"
    },
    {
        id : "tt7935784",
        video: "B_CzSjhOGzM"
    },
    {
        id : "tt1475582",
        video: "y9ZouUyPKx8"
    }
]

const titulo = document.getElementById("titulo")
const contenedorPelis = document.getElementById("contenedorPelis")


videos.forEach(element => {
    const contenedorImagen = document.createElement("a")
    const imagen = document.createElement("img")
    fetch(`http://www.omdbapi.com/?apikey=b46a13da&i=${element.id}`)
    .then(response => response.json())
    .then(data => {
        imagen.src = data.Poster
        contenedorImagen.href = "templates/peliculas.html"
        imagen.addEventListener("click", function(){
            localStorage.setItem("titulo", JSON.stringify(data.Title))
            const peliculaEncontrada = videos.find(peli => peli.id === element.id);
            const videoTrailer = peliculaEncontrada.video;
            localStorage.setItem("video", videoTrailer)
        })
        contenedorImagen.appendChild(imagen)
        contenedorPelis.appendChild(contenedorImagen)
    })
    .catch(error => console.error("Error:", error));
    
});

