const pelicula = document.getElementById("pelicula")

const tituloPeli = localStorage.getItem("titulo")

const descripcion = document.createElement("div")
descripcion.className = "descripcion"
const titulo = document.createElement("h1")
const actores = document.createElement("p")
const año = document.createElement("p")
const duracion = document.createElement("p")
const rating = document.createElement("p")
const descripcionPeli = document.createElement("p")

const img = document.createElement("img")

fetch(`http://www.omdbapi.com/?apikey=b46a13da&t=${tituloPeli}`)
    .then(response => response.json())
    .then(data => {
        
        if (data.Title != "Null"){
            titulo.innerHTML = data.Title
            actores.innerHTML = "Actores: " + data.Actors
            año.innerHTML = "Año: " + data.Year
            duracion.innerHTML = "Duración: " + data.Runtime
            rating.innerHTML = "ImdbRating: " + data.imdbRating
            descripcionPeli.innerHTML = "Descripcion: " + data.Plot
            img.src = data.Poster

            
            descripcion.append(titulo, actores, año, duracion, rating, descripcionPeli)
            pelicula.append(img, descripcion)

            const trailer = localStorage.getItem("video")
            const video = document.getElementById("trailer")
            video.src = `https://www.youtube.com/embed/${trailer}`
        }
        
    })
    .catch(error => console.error("Error:", error));



