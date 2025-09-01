class Cliente{
    #nombre
    #direccion
    constructor(nombre, direccion){
        this.#nombre = nombre
        this.#direccion = direccion
    }

    getNombre(){
        return this.#nombre
    }
    getDireccion(){
        return this.#direccion
    }
    mostrarInfo(){
        return `cliente: ${this.#nombre} - Direccion ${this.#direccion}`
    }
}

class Pedido{
    #cliente
    #productos
    #estado
    constructor(cliente) {
        this.#cliente = cliente
        this.#productos = []
        this.#estado = "pendiente"
    }
    agregarProducto(nombre, cantidad){
        this.#productos.push({
            "nombreProducto": nombre,
            "cantidad": cantidad
        })
    }

    cambiarEstado(nuevoEstado){
        this.#estado = "Entregado"
    }

    mostrarResumen(){
        console.log("Pedido📦: ")
        console.log(this.#cliente.mostrarInfo())
        console.log("Productos🛒: ")
        for(let i = 0; i < this.#productos.length; i++){
            console.log(`Nombre: ${this.#productos[i].nombreProducto} x Cantidad ${this.#productos[i].cantidad}`)
        }
        console.log("... ")
        console.log("🚚Estado actual: " + this.#estado)
    
    }
}

let cliente1 = new Cliente("Juan", "Barrio Caribe")
let pedido1 = new Pedido(cliente1)
pedido1.agregarProducto("Yogurt", 2)
pedido1.agregarProducto("Papas",2)
pedido1.mostrarResumen()
pedido1.cambiarEstado()
pedido1.mostrarResumen()