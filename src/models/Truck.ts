import { Vehicle } from "./Vehicle";

/**
 * Класс Truck — грузовик.
 * 
 * Демонстрирует:
 * - НАСЛЕДОВАНИЕ: расширяет Vehicle
 * - ПОЛИМОРФИЗМ: своя реализация абстрактных методов
 * - ИНКАПСУЛЯЦИЯ: private поля для груза
 */
export class Truck extends Vehicle {
  // private поля — управление грузом скрыто
  private readonly _maxCargoWeight: number;
  private _currentCargoWeight: number = 0;

  constructor(
    brand: string,
    model: string,
    year: number,
    maxSpeed: number,
    maxCargoWeight: number
  ) {
    super(brand, model, year, maxSpeed);
    this._maxCargoWeight = maxCargoWeight;
  }

  // --- Геттеры (инкапсуляция) ---

  public get maxCargoWeight(): number {
    return this._maxCargoWeight;
  }

  public get currentCargoWeight(): number {
    return this._currentCargoWeight;
  }

  // --- Собственные методы ---

  /** Загрузить груз */
  public loadCargo(weight: number): void {
    if (weight <= 0) {
      console.log(`  ✖ Некорректный вес груза`);
      return;
    }
    const available = this._maxCargoWeight - this._currentCargoWeight;
    const loaded = Math.min(weight, available);
    this._currentCargoWeight += loaded;

    if (loaded < weight) {
      console.log(`  ⚠ ${this.getFullName()} — загружено ${loaded} кг из ${weight} кг (перегруз!)`);
    } else {
      console.log(`  ✔ ${this.getFullName()} — загружено ${loaded} кг (всего: ${this._currentCargoWeight}/${this._maxCargoWeight} кг)`);
    }
  }

  /** Разгрузить */
  public unloadCargo(weight: number): void {
    if (weight <= 0) {
      console.log(`  ✖ Некорректный вес груза`);
      return;
    }
    const unloaded = Math.min(weight, this._currentCargoWeight);
    this._currentCargoWeight -= unloaded;
    console.log(`  ✔ ${this.getFullName()} — разгружено ${unloaded} кг (осталось: ${this._currentCargoWeight} кг)`);
  }

  // --- Реализация абстрактных методов (ПОЛИМОРФИЗМ) ---

  /** Грузовик разгоняется медленно — 10 км/ч за шаг */
  protected getAcceleration(): number {
    return 10;
  }

  /** Грузовик потребляет много топлива — 12% за шаг */
  protected getFuelConsumption(): number {
    return 12;
  }

  /** Вывод информации о грузовике */
  public displayInfo(): void {
    console.log(`  🚛 Грузовик: ${this.getFullName()}`);
    console.log(`     Груз: ${this._currentCargoWeight}/${this._maxCargoWeight} кг, Макс. скорость: ${this.maxSpeed} км/ч`);
    console.log(`     Скорость: ${this.currentSpeed} км/ч, Топливо: ${this.fuelLevel.toFixed(1)}%`);
  }
}
