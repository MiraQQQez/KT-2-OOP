import { Vehicle } from "./Vehicle";

/**
 * Класс Car — легковой автомобиль.
 * 
 * Демонстрирует:
 * - НАСЛЕДОВАНИЕ: расширяет абстрактный класс Vehicle
 * - ПОЛИМОРФИЗМ: переопределяет абстрактные методы своей реализацией
 * - ИНКАПСУЛЯЦИЯ: собственные private поля
 */
export class Car extends Vehicle {
  // private поле — тип кузова доступен только внутри Car
  private readonly bodyType: string;

  constructor(
    brand: string,
    model: string,
    year: number,
    maxSpeed: number,
    bodyType: string
  ) {
    // Вызов конструктора родителя (Vehicle)
    super(brand, model, year, maxSpeed);
    this.bodyType = bodyType;
  }

  // --- Реализация абстрактных методов (ПОЛИМОРФИЗМ) ---

  /** Легковой автомобиль разгоняется на 30 км/ч за шаг */
  protected getAcceleration(): number {
    return 30;
  }

  /** Расход топлива — 5% за шаг движения */
  protected getFuelConsumption(): number {
    return 5;
  }

  /** Вывод информации о легковом автомобиле */
  public displayInfo(): void {
    console.log(`  🚗 Легковой автомобиль: ${this.getFullName()}`);
    console.log(`     Кузов: ${this.bodyType}, Макс. скорость: ${this.maxSpeed} км/ч`);
    console.log(`     Скорость: ${this.currentSpeed} км/ч, Топливо: ${this.fuelLevel.toFixed(1)}%`);
  }
}
