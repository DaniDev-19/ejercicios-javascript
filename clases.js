class Papel{
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho = ancho;
    }
}
let Papel_A = class{
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho= ancho;
    } 
}
let Papel_B = class PapelX{
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho= ancho;
    } 
}

class Deportista{
    constructor(nombre, apellido){
        this.nombre = nombre;
        this.apellido = apellido;
    }
}
class Futbolista extends Deportista{
    constructor(nombre, apellido, goles){
        super(nombre, apellido)
        this._goles = goles;
    }
    get goles(){
        return this._goles;
    }
    set goles(nuevoGoles){
        this._goles = nuevoGoles;
    }
} 