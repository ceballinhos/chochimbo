//Encapsulamiento
/*El encapsulamientose refiere a poder controlar el acceso de los metodos y de un objeto.Esto se lograss por medio de lo siguiente:

-Publico: Significa que se puede acceder desde cualquier parte
-Protegido: Lo veremos en otra clase
-Privado: Hace que los atributos y metodos solo pueda ser accedidos dentros de la misma clase y no fuera de ella.

LOS 4 PILARES DE LA POO
-Encapsulamiento (
Público
Privado #
)
-Herencia
-Abstracción
-Plomorfismo

La POO es un parádigma basado en objetos. Los objetos son una representación de cualquier cpsa del mundo real.
Cada objeto tiene carácteristicas "Atributos" y comportamientos "Métodos".

Los objetos son creados a partir de moldes o plantillas llamadas Clases.

*/

class CuentaBancaria{
    #contraseña //  Privado
    #cedula
    #saldo
    constructor(dueño, contraseña, cedula, correo, saldo){
        this.dueño = dueño                 //Público
        this.#contraseña = contraseña      //Privado
        this.#cedula = cedula              //Privado
        this.correo = correo               //Público
        this.#saldo = saldo                //Privado
    }

    consultarSaldo(contraseña, cedula){
        if(this.#cedula == cedula && this.#contraseña == contraseña)
        {
            console.log("Su saldo es: " + this.#saldo)
        }else{
            console.log("Usted no tiene acceso a esa información")
        }
    }
}
 
//Objeto -> Instacia de la clase. (Hecho a partir de la clase)
let cuenta1 = new CuentaBancaria ("Brahiam", 1234, 100100, "brahiam@gmail.com", 200000)

cuenta1.consultarSaldo(1234, 100100)
console.log(cuenta1.dueño)