class Usuario{
    #nombre
    #correo
    #contraseña
    constructor(nombre, correo, contraseña){
        this.#nombre = nombre
        this.#correo = correo
        this.#contraseña = contraseña
    }

    get nombre(){
        return this.#nombre
    }
    
    set nombre(nuevoNombre){
        this.nombre = nuevoNombre
    }

    get correo(){
        return this.#correo 
    }

    set correo(nuevoCorreo){
        this.#correo = nuevoCorreo
    }

    verPerfil(){
        console.log(`Nombre ${this.nombre} - correo ${this.correo}`)
    }
}


class Estudiante extends Usuario{
    #cursosInscritos
    constructor(nombre, correo, contraseña){
        super(nombre, correo, contraseña)
        this.#cursosInscritos = []
    }

    inscribirCurso(nombreCurso){
        if(this.#cursosInscritos.includes(nombreCurso)){
            console.log("El curso ya esta inscrito")
        }else{
            this.#cursosInscritos.push(nombreCurso)
        }
    }

    get cursosInscritos(){
        return this.#cursosInscritos
    }

   
}

class Docente extends Usuario{
    #asignaturasDictadas
    constructor(nombre, correo, contraseña){
        super(nombre, correo, contraseña)
        this.#asignaturasDictadas = []
    }

    agregarAsignaturas(nombreAsignatura){
        if(this.asignaturasDictadas.includes(nombreAsignatura)){
            console.log("la asignatura ya esta en la lista")
        }else{
            this.#asignaturasDictadas.push(nombreAsignatura)
        }
        
    }

    get asignaturasDictadas(){
        return this.#asignaturasDictadas
    }

}

let estudiante = new Estudiante("santi", "santi@gmail.com", "santi123")

estudiante.inscribirCurso("matematicas")
estudiante.inscribirCurso("programacion")
estudiante.inscribirCurso("matematicas")
estudiante.verPerfil()
console.log(estudiante.cursosInscritos)

let docente = new Docente("anto", "anto@gmail.com", "anto123")
docente.agregarAsignaturas("ingles")
docente.agregarAsignaturas("ingles")
docente.agregarAsignaturas("ingles")
docente.agregarAsignaturas("ingles")
docente.agregarAsignaturas("programacion")
console.log(docente.asignaturasDictadas)
