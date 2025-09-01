class Espacio {
    constructor(nombre, ubicacion) {
        this.nombre = nombre
        this.ubicacion = ubicacion
    }

    mostrar() {
        console.log(`Espacio: ${this.nombre} - Ubicación: ${this.ubicacion}`)
    }
}


class Bloque {
    constructor(titulo, horarioInicio, horaFin) {
        this.titulo = titulo
        this.horarioInicio = horarioInicio
        this.horaFin = horaFin
    }

    mostrar() {
        console.log(`Bloque: ${this.titulo} - Horario: ${this.horarioInicio} a ${this.horaFin}`)
    }
}


class Area {
    constructor(nombre) {
        this.nombre = nombre
        this.espacios = [] 
    }

    agregarEspacio(espacio) {
        if (espacio instanceof Espacio) {
            this.espacios.push(espacio)
        } else {
            console.log("Error: Solo se pueden agregar objetos de tipo Espacio")
        }
    }

    listarEspacios() {
        console.log(`Espacios en el área ${this.nombre}:`)
        this.espacios.forEach(espacio => espacio.mostrar())
    }
}


class Agenda {
    constructor() {
        this.bloques = [] 
    }

    agregarBloque(bloque) {
        if (bloque instanceof Bloque) {
            this.bloques.push(bloque)
        } else {
            console.log("Error: Solo se pueden agregar objetos de tipo Bloque")
        }
    }

    mostrarAgenda() {
        console.log("Agenda del evento:")
        this.bloques.forEach(bloque => bloque.mostrar())
    }
}


class Actividad {
    constructor(titulo, tipo) {
        this.titulo = titulo
        this.tipo = tipo
        this.ponente = null 
        this.agenda = new Agenda() 
    }

    asignarPonente(ponente) {
        if (ponente instanceof Ponente) {
            this.ponente = ponente
            ponente.agregarActividad(this) 
        } else {
            console.log("Error: Solo se pueden asignar objetos de tipo Ponente")
        }
    }

    mostrarInfo() {
        console.log(`Actividad: ${this.titulo} - Tipo: ${this.tipo}`)
        if (this.ponente) {
            console.log(`Ponente: ${this.ponente.nombre}`)
        }
        this.agenda.mostrarAgenda()
    }
}


class Ponente {
    constructor(nombre, especialidad) {
        this.nombre = nombre
        this.especialidad = especialidad
        this.actividades = [] 
    }

    agregarActividad(actividad) {
        if (actividad instanceof Actividad) {
            this.actividades.push(actividad)
        }
    }

    impartirActividad(actividad) {
        actividad.asignarPonente(this)
    }

    listarActividades() {
        console.log(`Actividades del ponente ${this.nombre}:`)
        this.actividades.forEach(actividad => 
            console.log(`- ${actividad.titulo} (${actividad.tipo})`)
        )
    }
}


class Asistente {
    constructor(nombre) {
        this.nombre = nombre
    }

    inscribirse(actividad) {
       
        console.log(`${this.nombre} se ha inscrito en la actividad: ${actividad.titulo}`)
        actividad.mostrarInfo()
    }
}


class Evento {
    constructor(nombre) {
        this.nombre = nombre
        this.areas = [] 
    }

    agregarArea(area) {
        if (area instanceof Area) {
            this.areas.push(area)
        } else {
            console.log("Error: Solo se pueden agregar objetos de tipo Area")
        }
    }

    mostrarAreas() {
        console.log(`Áreas del evento ${this.nombre}:`)
        this.areas.forEach(area => {
            console.log(`- ${area.nombre}`)
            area.listarEspacios()
        })
    }
}


function probarSistema() {
    console.log("=== PRUEBA DEL SISTEMA DE GESTIÓN DE EVENTOS ===\n")
    
    
    const auditorio = new Espacio("Auditorio Principal", "Edificio A, Planta Baja")
    const salaTalleres = new Espacio("Sala de Talleres", "Edificio B, Primer Piso")
    const plataformaVirtual = new Espacio("Plataforma Virtual", "https://evento-tecnologico.com")
    
  
    const areaCharlas = new Area("Charlas Técnicas")
    areaCharlas.agregarEspacio(auditorio)
    areaCharlas.agregarEspacio(plataformaVirtual)
    
    const areaTalleres = new Area("Talleres Prácticos")
    areaTalleres.agregarEspacio(salaTalleres)
    
    
    const evento = new Evento("Tech Summit 2023")
    evento.agregarArea(areaCharlas)
    evento.agregarArea(areaTalleres)
    
    
    evento.mostrarAreas()
    console.log("\n")
    
   
    const bloque1 = new Bloque("Introducción", "09:00", "09:30")
    const bloque2 = new Bloque("Desarrollo", "09:30", "10:30")
    const bloque3 = new Bloque("Preguntas", "10:30", "11:00")
    
    
    const actividad = new Actividad("JavaScript Moderno", "Charla Técnica")
    actividad.agenda.agregarBloque(bloque1)
    actividad.agenda.agregarBloque(bloque2)
    actividad.agenda.agregarBloque(bloque3)
    
    
    const ponente = new Ponente("Ana García", "Desarrollo Web")
    ponente.impartirActividad(actividad)
    
 
    console.log("=== INFORMACIÓN DE LA ACTIVIDAD ===")
    actividad.mostrarInfo()
    console.log("\n")
    
    
    console.log("=== ACTIVIDADES DEL PONENTE ===")
    ponente.listarActividades()
    console.log("\n")
    
   
    const asistente = new Asistente("Carlos Mendoza")
    console.log("=== INSCRIPCIÓN DE ASISTENTE ===")
    asistente.inscribirse(actividad)
}


probarSistema()