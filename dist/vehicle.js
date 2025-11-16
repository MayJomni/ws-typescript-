"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
// Implémentation de la classe Car
class Car {
    // Constructeur
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implémentation de la méthode start
    start() {
        console.log(`Moteur de la voiture démarré - ${this.year} ${this.make} ${this.model}`);
    }
    // Méthode supplémentaire pour afficher les informations
    displayInfo() {
        console.log(`Voiture: ${this.year} ${this.make} ${this.model}`);
    }
}
exports.Car = Car;
// Fonction principale pour démontrer le fonctionnement
function main() {
    console.log("=== Démonstration du projet Vehicle ===");
    // Création d'instances de la classe Car
    const car1 = new Car("Toyota", "Camry", 2023);
    const car2 = new Car("Honda", "Civic", 2022);
    const car3 = new Car("Ford", "Mustang", 2024);
    // Tableau de voitures
    const cars = [car1, car2, car3];
    // Démonstration avec chaque voiture
    cars.forEach((car, index) => {
        console.log(`\n--- Voiture ${index + 1} ---`);
        car.displayInfo();
        car.start();
    });
    console.log("\n=== Démonstration terminée ===");
}
// Exécution du programme
main();
