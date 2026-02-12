import { Vehicle } from "./models/Vehicle";
import { Car } from "./models/Car";
import { Bus } from "./models/Bus";
import { Truck } from "./models/Truck";

/**
 * Главный файл — демонстрация всех принципов ООП.
 * Запуск: npm run dev (или npm start)
 */

// ============================================================
// 1. ИНКАПСУЛЯЦИЯ
// Поля _currentSpeed, _fuelLevel, _isEngineRunning — private,
// доступ к ним только через геттеры и методы.
// Нельзя написать car._currentSpeed = 999 — компилятор не даст.
// ============================================================
console.log("═══════════════════════════════════════════════");
console.log("  1. ИНКАПСУЛЯЦИЯ");
console.log("═══════════════════════════════════════════════");

const car = new Car("Toyota", "Camry", 2024, 220, "Седан");
car.displayInfo();

console.log("\n  Запускаем двигатель и едем:");
car.startEngine();
car.move();
car.move();

console.log("\n  Доступ к скорости только через геттер:");
console.log(`  car.currentSpeed = ${car.currentSpeed} (readonly геттер)`);
// car._currentSpeed = 999;  // ← ОШИБКА компиляции! private поле

console.log("\n  Заправка через метод (валидация внутри):");
car.refuel(50);

// ============================================================
// 2. АБСТРАКЦИЯ
// Vehicle — абстрактный класс, нельзя создать его экземпляр.
// IMovable, IFuelable, IPassengerCarrier — интерфейсы-контракты.
// ============================================================
console.log("\n═══════════════════════════════════════════════");
console.log("  2. АБСТРАКЦИЯ");
console.log("═══════════════════════════════════════════════");

// const v = new Vehicle(...);  // ← ОШИБКА! Абстрактный класс нельзя создать
console.log("  Абстрактный класс Vehicle нельзя создать напрямую.");
console.log("  Интерфейсы IMovable, IFuelable задают контракт без реализации.");
console.log("  Каждый наследник ОБЯЗАН реализовать абстрактные методы:");
console.log("    - getAcceleration()");
console.log("    - getFuelConsumption()");
console.log("    - displayInfo()");

// ============================================================
// 3. НАСЛЕДОВАНИЕ
// Car, Bus, Truck — наследники Vehicle.
// Они получают все публичные/protected методы и поля родителя.
// Bus дополнительно реализует интерфейс IPassengerCarrier.
// ============================================================
console.log("\n═══════════════════════════════════════════════");
console.log("  3. НАСЛЕДОВАНИЕ");
console.log("═══════════════════════════════════════════════");

const bus = new Bus("Mercedes", "Sprinter", 2023, 140, 20);
const truck = new Truck("Volvo", "FH16", 2022, 120, 25000);

console.log("  Все наследники получают методы родителя (startEngine, move, stop...):");
console.log("");

bus.displayInfo();
console.log("");
truck.displayInfo();

console.log("\n  Bus дополнительно реализует IPassengerCarrier:");
bus.boardPassengers(15);
bus.boardPassengers(10); // не хватит мест

console.log("\n  Truck имеет собственные методы для груза:");
truck.loadCargo(20000);
truck.loadCargo(10000); // перегруз

// ============================================================
// 4. ПОЛИМОРФИЗМ
// Работаем с массивом Vehicle[], но каждый объект ведёт себя
// по-своему — вызываются переопределённые методы наследников.
// ============================================================
console.log("\n═══════════════════════════════════════════════");
console.log("  4. ПОЛИМОРФИЗМ");
console.log("═══════════════════════════════════════════════");

// Массив базового типа Vehicle — но в нём разные объекты
const fleet: Vehicle[] = [
  new Car("BMW", "M5", 2024, 305, "Седан"),
  new Bus("ЛиАЗ", "5292", 2021, 90, 100),
  new Truck("КАМАЗ", "65115", 2020, 100, 15000),
];

console.log("  Вызываем одинаковые методы на разных типах транспорта:\n");

for (const vehicle of fleet) {
  // Один и тот же вызов — разное поведение (полиморфизм!)
  vehicle.displayInfo();
  vehicle.startEngine();
  vehicle.move(); // разное ускорение и расход у каждого
  vehicle.move();
  vehicle.stop();
  vehicle.stopEngine();
  console.log("");
}

// ============================================================
// ИТОГ
// ============================================================
console.log("═══════════════════════════════════════════════");
console.log("  ИТОГ: Все 4 принципа ООП продемонстрированы");
console.log("═══════════════════════════════════════════════");
console.log("  ✔ Инкапсуляция  — private/protected поля, геттеры, валидация");
console.log("  ✔ Абстракция    — абстрактный класс Vehicle, интерфейсы");
console.log("  ✔ Наследование  — Car, Bus, Truck extends Vehicle");
console.log("  ✔ Полиморфизм   — единый интерфейс, разное поведение");
