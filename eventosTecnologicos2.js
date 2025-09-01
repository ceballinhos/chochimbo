class evento{
    nombre
    area = []
    espacioFisico
    espacioVirtual
    

    constructor(nombre, area, espacioFisico, espacioVirtual){
        this.nombre = nombre
        this.area = area
        this.espacioFisico = espacioFisico
        this.espacioVirtual = espacioVirtual

    }

    
}

class ponente{
   actividades = []
   nombre 
   especialidad 

   constructor(actividades, nombre, especialidad){
    this.actividades = actividades
    this.nombre = nombre
    this.especialidad = especialidad
   }
   agregarActividades(){
    console.log(`Titulo: ${this.actividades}`)
   }
}

class actividades{
    ponente = []
    titulo
    tipo

    constructor(titulo, tipo){
        this.titulo = titulo
        this.tipo = tipo
    }
    
    get titulo() {
        return this.titulo
    }

    set titulo(nuevoTitulo) {
        this.titulo = nuevoTitulo
    }

    get tipo() {
        return this.tipo
    }

    set tipo (nuevoTipo){
        this.tipo = nuevoTipo
    }
   
   

    asignarPonente(){
        console.log(`Nombre del ponente: ${this.ponente}`)
    }

    mostrarinfo(){
        console.log(`Titulo: ${this.titulo} -Tipo: ${this.tipo}`)
    }



}

class asistente extends actividades{
    nombre

    constructor(nombre){
        this.nombre = nombre
        super(titulo, tipo)
    }
    inscribirActividad(){
        console.log(`Titulo: ${this.titulo} -Tipo: ${this.tipo}`)  
    }

}

class espacios extends evento{
    nombre
    ubicacion
    
    constructor(nombre, ubicacion){
        this.nombre = nombre
        this.ubicacion = ubicacion
        super(espacioFisico, espacioVirtual)
    }
}

class areasDelEvento{
  nombre
  
  constructor(nombre){
    this.nombre = nombre
  }

  agregarEspacio(areasDelEvento){
    if (espacios.length <=0){
        console.log("No puede estar vacio")
    }else{
        this.espacios.push(areasDelEvento)
    }
  }

  listaEspacios(){
    console.log(`Lista: ${espacios}`) 
  }
}

class bloque {
    titulo 
    horarioInicio
    horaFin

    constructor(titulo, horarioInicio, horaFin){
        this.titulo = titulo
        this.horarioInicio = horarioInicio
        this.horaFin = horaFin
       
    }

    mostrarBloques(){
        console.log(`Bloques: ${bloque}`)
    }
}
class agendas extends bloque{
    bloques

    constructor(bloques){
        this.bloques = bloques
        super(titulo)
    }

    agregarBloques(bloque){


    }


}