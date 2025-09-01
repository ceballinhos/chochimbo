class Participante {
    #nombre
    #correo
    #id

    constructor(nombre, correo, id) {
        this.#nombre = nombre
        this.#correo = correo
        this.#id = id
    }

    get nombre() {
        return this.#nombre
    }

    
    set nombre(nuevoNombre) {
        this.nombre = nuevoNombre
    }

    get correo() {
        return this.#correo
    }

    set correo(nuevoCorreo) {
        this.#correo = nuevoCorreo
    }

    get id() {
        return this.#id
    }

    mostrarDatos() {
        console.log(` ID: ${this.id} Nombre ${this.nombre} - correo ${this.correo}`)
    }
}

class Ponente extends Participante {
    #charla
    constructor(nombre, correo, id) {
        super(nombre, correo, id)
        this.#charla = []
    }
    asignarCharla(tituloCharla) {
        if (tituloCharla.length <=0){
            console.log("No puede estar vacio")
        }else{
            this.#charla.push(tituloCharla)
        }

       
    }
    verCharla() {
        return this.#charla
    }
}

class Asistente extends Participante {
    #eventosInscritos
    constructor(nombre, correo, id) {
        super(nombre, correo, id)
        this.#eventosInscritos = []
    }

    inscribirseEvento(nombreEvento) {
        if (this.#eventosInscritos.includes(nombreEvento)) {
            console.log("Ya se inscribió a este evento")
        } else {
            this.#eventosInscritos.push(nombreEvento)
        }
    }
    verEventos() {
        return this.#eventosInscritos
    }
}

let asistente = new Asistente("santi", "santi@gmail.com", "2143242")
asistente.inscribirseEvento("hackaton")
asistente.inscribirseEvento("hackaton")
asistente.inscribirseEvento("taller")
asistente.inscribirseEvento("conferencia")
console.log(asistente.verEventos())
asistente.mostrarDatos()


let ponente = new Ponente("sara", "sara@gmail.com", "124342356")
ponente.asignarCharla("safasf")
console.log(ponente.verCharla())
ponente.mostrarDatos()
