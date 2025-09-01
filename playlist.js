//playlist -> Lista de musica, que se crea por lo general en spotify

class Playlist{
    constructor(nombre, genero, canciones, duracion_total, nro_seguidores){
        this.nombre = nombre //Nombre playlist
        this.genero = genero //Genero dominante de la playlist
        this.canciones = [] //listado de canciones
        this.duracion_total = duracion_total //Duración en minutos de la playlist
        this.nro_seguidores = nro_seguidores //Cantidad de seguidores de la playlist
    }

    añadirCancion(cancion){
        this.canciones.push(cancion)
        console.log("Canción agregada")
        console.log("-------")
    }

    verCanciones(){
        console.log("\n La canciones agregadas son:")
        for(let i = 0; i < this.canciones.length; i++){
            console.log(this.canciones[i])
            console.log("-------")
        }
    }

    eliminarCancion(cancion){
        let encontrar = false
        for(let i = 0; i < this.canciones.length; i++){
            if(this.canciones[i] == cancion){
                this.canciones.slice(i,1)
                console.log("\n Cancion Eliminada " + cancion)
                encontrar = true
                console.log("-------")
            }
        }
        if(encontrar == false){
            console.log("\n La cancion no esta en la PLaylist")
        }
    }
    reproducirCancion(){
        let aleatoria = Math.floor(Math.random()*this.canciones.length)
        let cancion = this.canciones[aleatoria]
        console.log("la cancion que se esta reproducionedo es: " + cancion)
        console.log("-------")
        this.eliminarCancion(cancion)
    }
}



let miPlaylist = new Playlist("De todito", "Para todo Publico", 100 , 10)
miPlaylist.añadirCancion("Sentimiento Villero")
miPlaylist.añadirCancion("La flaca")
miPlaylist.añadirCancion("La costa del silencio")
miPlaylist.añadirCancion("Fiesta Pagana")
miPlaylist.añadirCancion("Esclava")

miPlaylist.verCanciones()
miPlaylist.eliminarCancion("La flaca")
miPlaylist.reproducirCancion()