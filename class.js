//El nombre de la clase debe iniciar siempre en Mayúscula
class Proyector{
//Constructor -> Es el metodo que creará el objeto
//Parametros ->Lo que hay dentro de los parentesis
    constructor(color, tamaño, forma, garantia, marca){
        //Atributos -> Describe el objeto
        this.color = color
        this.tamaño = tamaño
        this.forma = forma
        this.garantia = garantia
        this.marca = marca
    }

    verEspecificacione(){
        console.log(`Color: ${this.color}`)
        console.log(`Tamaño: ${this.tamaño}`)
        console.log(`Forma: ${this.forma}`)
        console.log(`Garantia: ${this.garantia}`)
        console.log(`Marca: ${this.marca}\n`)
    }
    encender(){
        console.log("Proyector encendido 🎀")
    }

    apagar(){
        console.log("Proyector Apagado 💤")
    }
}

//objeto ->Instancia de una clase,es decir:Hecho a partir de una clase
let proyector1 = new Proyector("blanco", "Grande", "cuadrado", false, "epson" )
proyector1.verEspecificacione()
proyector1.encender()


let proyector2 = new Proyector("Negro", "Mediano", "cilindrico", true, "samsung" )
proyector2.verEspecificacione()
proyector2.apagar()