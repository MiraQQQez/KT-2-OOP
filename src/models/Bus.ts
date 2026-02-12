import { Vehicle } from "./Vehicle";
import { IPassengerCarrier } from "../interfaces/IPassengerCarrier";

/**
 * Класс Bus — автобус.
 * 
 * Демонстрирует:
 * - НАСЛЕДОВАНИЕ: расширяет Vehicle
 * - ПОЛИМОРФИЗМ: своя реализация абстрактных методов
 * - Реализация дополнительного интерфейса IPassengerCarrier
 * - ИНКАПСУЛЯЦИЯ: private поля для пассажиров
 */
export class Bus extends Vehicle implements IPassengerCarrier {
  // private поля — управление пассажирами скрыто от внешнего мира
  private readonly _maxPassengers: number;
  private _passengerCount: number = 0;

  constructor(
    brand: string,
    model: string,
    year: number,
    maxSpeed: number,
    maxPassengers: number
  ) {
    super(brand, model, year, maxSpeed);
    this._maxPassengers = maxPassengers;
  }

  // --- Геттеры (инкапсуляция) ---

  public get maxPassengers(): number {
    return this._maxPassengers;
  }

  public get passengerCount(): number {
    return this._passengerCount;
  }

  // --- Реализация IPassengerCarrier ---

  /** Посадить пассажиров в автобус */
  public boardPassengers(count: number): void {
    if (count <= 0) {
      console.log(`  ✖ Некорректное количество пассажиров`);
      return;
    }
    const available = this._maxPassengers - this._passengerCount;
    const boarded = Math.min(count, available);
    this._passengerCount += boarded;

    if (boarded < count) {
      console.log(`  ⚠ ${this.getFullName()} — посажено ${boarded} из ${count} (нет мест)`);
    } else {
      console.log(`  ✔ ${this.getFullName()} — посажено ${boarded} пассажиров (всего: ${this._passengerCount}/${this._maxPassengers})`);
    }
  }

  /** Высадить пассажиров из автобуса */
  public disembarkPassengers(count: number): void {
    if (count <= 0) {
      console.log(`  ✖ Некорректное количество пассажиров`);
      return;
    }
    const disembarked = Math.min(count, this._passengerCount);
    this._passengerCount -= disembarked;
    console.log(`  ✔ ${this.getFullName()} — высажено ${disembarked} пассажиров (осталось: ${this._passengerCount})`);
  }

  // --- Реализация абстрактных методов (ПОЛИМОРФИЗМ) ---

  /** Автобус разгоняется медленнее — 15 км/ч за шаг */
  protected getAcceleration(): number {
    return 15;
  }

  /** Автобус потребляет больше топлива — 8% за шаг */
  protected getFuelConsumption(): number {
    return 8;
  }

  /** Вывод информации об автобусе */
  public displayInfo(): void {
    console.log(`  🚌 Автобус: ${this.getFullName()}`);
    console.log(`     Пассажиры: ${this._passengerCount}/${this._maxPassengers}, Макс. скорость: ${this.maxSpeed} км/ч`);
    console.log(`     Скорость: ${this.currentSpeed} км/ч, Топливо: ${this.fuelLevel.toFixed(1)}%`);
  }
}
