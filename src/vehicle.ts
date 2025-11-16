// Définition de l'interface Vehicle
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Implémentation de la classe Car
class Car implements Vehicle {
    // Propriétés
    make: string;
    model: string;
    year: number;

    // Constructeur
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implémentation de la méthode start
    start(): void {
        console.log(`Moteur de la voiture démarré - ${this.year} ${this.make} ${this.model}`);
    }

    // Méthode supplémentaire pour afficher les informations
    displayInfo(): void {
        console.log(`Voiture: ${this.year} ${this.make} ${this.model}`);
    }
}

// Fonction principale pour démontrer le fonctionnement
function main(): void {
    console.log("=== Démonstration du projet Vehicle ===");
    
    // Création d'instances de la classe Car
    const car1 = new Car("Toyota", "Camry", 2023);
    const car2 = new Car("Honda", "Civic", 2022);
    const car3 = new Car("Ford", "Mustang", 2024);

    // Tableau de voitures
    const cars: Car[] = [car1, car2, car3];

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

// Export pour pouvoir utiliser dans d'autres fichiers
export { Vehicle, Car };