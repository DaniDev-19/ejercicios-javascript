class Animal {
    constructor(nombre, peso, edad) {
        this.nombre = nombre;
        this.peso = peso;
        this.edad = edad;
    }
    informacion() {
        return `${this.nombre} - ${this.peso} kg.- ${this.edad} años`;
    }
}

class Perro extends Animal {
    constructor(nombre, peso, edad, raza) {
        super(nombre, peso, edad); // Llama al constructor de Animal
        this.raza = raza;
    }
    informacion() {
        return `${this.nombre} - ${this.peso} kg.- ${this.edad} años - ${this.raza}`;
    }
}

class Gato extends Animal {
    constructor(nombre, peso, edad, sexo) {
        super(nombre, peso, edad); // Llama al constructor de Animal
        this.sexo = sexo;
    }
    informacion() {
        return `${this.nombre} - ${this.peso} kg.- ${this.edad} años - ${this.sexo}`;
    }
}

class Conejo extends Animal {
    constructor(nombre, peso, edad, color) {
        super(nombre, peso, edad); // Llama al constructor de Animal
        this.color = color;
    }
    informacion() {
        return `${this.nombre} - ${this.peso} kg.- ${this.edad} años - ${this.color}`;
    }
}

// Crea instancias de los animales
const perro1 = new Perro('Stam', 12, 3, 'Pitbull');
const gato1 = new Gato('Marsi', 5, 2, 'Hembra');
const conejo1 = new Conejo('Sombrerero Loco', 3, 4, 'Gris');

// Arreglo de animales
const animales = [perro1, gato1, conejo1];

function mostrarAnimales() {
    const lista = document.getElementById('listaAnimales');
    const ocultar = document.getElementsByClassName('lista');
    // Limpia la lista antes de agregar nuevos elementos
    lista.innerHTML = "";

    animales.forEach(animal => {
        const item = document.createElement('li'); 
        item.textContent = animal.informacion();
        lista.appendChild(item);
        
    })
    if( lista.style.visibility == "hidden"){
        lista.style.visibility = "visible";
    }else{
        lista.style.visibility = "hidden";
        lista.style.visibility == "visible";
    };
}


// Añade el evento de clic al botón
document.querySelector("button").addEventListener("click", mostrarAnimales);
