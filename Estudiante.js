class estudiante{
    constructor(nombre, uniforme, colegio, tarjeta, grado){
        this.nombre = nombre
        this.uniforme = uniforme
        this.colegio = colegio
        this.tarjeta = tarjeta
        this.grado = grado

    }
    verInfo(){
        console.log(`El nombre del estudiante es: ${this.nombre}\n El color del uniforme es: ${this.uniforme}\n colegio en el que estudia es: ${this.colegio} \n El numero de tarjeta que identifica al estuainte es: ${this.tarjeta}\n El grado del estudiante es: ${this.grado}\n`)   
     }
}

let estudiante1 = new estudiante("Nieto", "No tiene", "No tiene", 1056105, "No tiene")
estudiante1.verInfo()

let estudiante2 = new estudiante("Sergio Gil", "Blanco", "Bosques del Norte", 12983091, "11")
estudiante2.verInfo()       