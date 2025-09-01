class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre
        this.precio = precio
    }
    getNombre() {
        return this.nombre
    }
    getPrecio() {
        return this.precio
    }
    mostrarInfo() {
        return `-Nombre: ${this.nombre} -Precio: ${this.precio}`
    }
}

class productoAlimenticio extends Producto {
    constructor(nombre, precio, fechaVencimiento) {
        super(nombre, precio)
        this.fechaVencimiento = fechaVencimiento
    }

    verificarFechaVencimiento(){
        if(this.fechaVencimiento > 15){
            console.log("está vencido")
        }else {
            console.log("esta bien")
        }
    }


}

class productoElectronico extends Producto {
    constructor(nombre, precio, garantia) {
        super(nombre, precio)
        this.garantia = garantia
    }

    mostrarGarantia(){
        console.log("su garantia es de " + this.garantia)
    }


}

let Producto1 = new productoAlimenticio("yogurt", 1500, 23)
let Producto2 = new productoElectronico("celular", 1200000, 12)
Producto1.verificarFechaVencimiento()
console.log(Producto1.mostrarInfo())
Producto2.mostrarGarantia()
console.log(Producto2.mostrarInfo())