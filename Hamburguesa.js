class Hamburguesa{
    constructor(Nombre, Tamaño, Ingredientes, Precio, Tipo){
        this.Nombre = Nombre
        this.Tamaño = Tamaño
        this.Ingredientes = Ingredientes
        this.Precio = Precio
        this.Tipo = Tipo
    }

    verInfo(){
        console.log(`El nombre de la Hamburguesa es: ${this.Nombre}\n El tamaño de la hamburguesa es: ${this.Tamaño}\n La hamburguesa tiene: ${this.Ingredientes}\n La hamburguesa vale: ${this.Precio}\n La hamburguesa es de tipo: ${this.Tipo}\n`)
    }
 
        Alimentar(){
        console.log("Alimentado 🎀")
    }

    Jugar(){
        console.log("Tirada🎉")
    }
}
let ingredientes = ["carne", "Queso", "Vegetales", "Pan", "Salsa"]
let Hamburguesa1 = new Hamburguesa ("Burguer 🍔🌙", "Grande", ingredientes, "$18.000", "triple carne")
Hamburguesa1.verInfo()
Hamburguesa1.Alimentar()

let Hamburguesa2 = new Hamburguesa ("Ranchera 🍔✨", "Mediana", ingredientes, "$25.000", "Doble carne")
Hamburguesa2.verInfo()
Hamburguesa2.Jugar()
