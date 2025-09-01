//Taller — Sistema de control de reservas en una sala de reuniones

class Empleado {
    #nombre
    #cargo
    constructor(nombre, cargo) {
        this.#nombre = nombre
        this.#cargo = cargo
    }
    getNombre() {
        return this.#nombre
    }
    getCargo() {
        return this.#cargo
    }
    mostrarInfo() {
        return `Empleado: ${this.#nombre} - Cargo: ${this.#cargo}`
    }
}
class ReservaSala {
    #empleado
    #fecha
    #hora
    #elementos
    #estado
    constructor(empleado, fecha, hora) {
        this.#empleado = empleado
        this.#fecha = fecha
        this.#hora = hora
        this.#elementos = []
        this.#estado = "pendiente"
    }

    agregarElemento(nombreElemento) {
        this.#elementos.push({
            "ElementosSolicitados": nombreElemento
        })
    }

    cambiarEstado(nuevoEstado) {
        this.#estado = "Entregado"
    }

    mostrarResumen() {
        console.log("Reserva de Sala🎀:")
        console.log(this.#empleado.mostrarInfo())
        console.log("Fecha📆: " + this.#fecha)
        console.log("Hora⌚: " + this.#hora)

        console.log("Elementos solicitados🛒: ")
        for (let i = 0; i < this.#elementos.length; i++) {
            console.log(`Elemento: ${this.#elementos[i].ElementosSolicitados}`)
        }
        console.log("... ")
        console.log("🚚Estado actual: " + this.#estado)
    }
}

let Empleado1 = new Empleado("Angi", "Ingeniera")
let Elemento1 = new ReservaSala(Empleado1, "21/07/2025", "4:56pm")
Elemento1.agregarElemento("Cita Comercial")
Elemento1.agregarElemento("Reunión de negocios")
Elemento1.cambiarEstado()
Elemento1.mostrarResumen()

let Empleado2 = new Empleado("Luis", "Auxiliar de Aseo")
let Elemento2 = new ReservaSala(Empleado2, "23/05/2025", "8:00am")
Elemento2.agregarElemento("Quejas y reclamos")
Elemento2.agregarElemento("Aumento de sueldo")
Elemento2.cambiarEstado()
Elemento2.mostrarResumen()

let Empleado3 = new Empleado("Nicoll", "Diseño Grafico")
let Elemento3 = new ReservaSala(Empleado3, "31/03/2025", "9:00am")
Elemento3.agregarElemento("Propuestas de mejora")
Elemento3.agregarElemento("Presentación de Proyecto")
Elemento3.mostrarResumen()


