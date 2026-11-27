const data = [
    {
        titulo : "Tak Ingin Usai",
        autor : "Keisya Levronka",
        ruta : "assets/keisya.mp3"
    },
    {
        titulo : "Bisa Tanpamu",
        autor : "Andmesh",
        ruta : "assets/andmesh.mp3"
    },
    {
        titulo : "Tutur Batin",
        autor : "Yura Yunita",
        ruta : "assets/yura.mp3"
    },
    {
        titulo : "Pergi Tak Meninggalkan",
        autor : "Ekhsan",
        ruta : "assets/ekhsan.mp3"
    },
    {
        titulo : "Rumah Singgah",
        autor : "Fabio Asher",
        ruta : "assets/fabio.mp3"
    }
]

const canciones = document.getElementById("canciones")
const lista = document.createElement("ul")

data.forEach(element => {
    const elementoLista = document.createElement("li")
    const contenedorCancion = document.createElement("div")
    const tituloCancion = document.createElement("b")
    const saltoLinea = document.createElement("br")
    const autorCancion = document.createElement("span")
    const contenedorBoton = document.createElement("div")
    contenedorBoton.classList = "boton"
    const tamañoTitulo = document.createElement("h1")
    const botonCancion = document.createElement("b")

    tituloCancion.innerHTML = element.titulo
    autorCancion.innerHTML = element.autor
    botonCancion.innerHTML = "−"

    contenedorBoton.addEventListener("click", function (){
        elementoLista.id = "seleccionada"
        botonCancion.innerHTML = "ǀǀ"
        const player = document.getElementById("player")

        player.src = element.ruta;
        player.play();
        
    })

    contenedorCancion.appendChild(tituloCancion)
    contenedorCancion.appendChild(saltoLinea)
    contenedorCancion.appendChild(autorCancion)

    tamañoTitulo.appendChild(botonCancion)
    contenedorBoton.appendChild(tamañoTitulo)

    elementoLista.appendChild(contenedorCancion)
    elementoLista.appendChild(contenedorBoton)

    lista.appendChild(elementoLista)


});

canciones.appendChild(lista)