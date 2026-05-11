// Interface Vehicle
interface Vehicle {
    make: string;
    model: string;
    year: number;

    start(): void;
}

// Classe Car qui implémente Vehicle
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Création d'une instance de Car
const myCar = new Car("Toyota", "Corolla", 2022);

// Appel de la méthode start
myCar.start();