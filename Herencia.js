//Herencia -> Es uno de los de los pilares de la POO, npos permite crear una clase padre  de la caul vamos qa heredar atributos y metodos hacia una clas hija o derivada

class Animal{
    constructor( nombre, edad , ){
        this.nombre = nombre
        this.edad = edad 
    }
    hacersonido(){
        console.log(`${this.nombre}hacer sonido `);

    }
}

let animal1 = new Animal("max", 2)
animal1.hacersonido()

class Gato extends Animal{
    constructor( nombre, edad ,color){
        super(nombre, edad )
        this.color = color
    }
    hacersonido(){
        super.hacersonido()
        console.log("Maullando...")

    }
}

let gato1 = new Gato("jpsep", 1, "blanco")
gato1.hacersonido()

class Perro extends Animal{
    ladrar(){
        console.log("Ladrando...")
    }
}

let perro1 = new Perro("tommy", 1)
perro1.hacersonido()
perro1.ladrar()
