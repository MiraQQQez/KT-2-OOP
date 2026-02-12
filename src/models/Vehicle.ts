import { IMovable } from "../interfaces/IMovable";
import { IFuelable } from "../interfaces/IFuelable";

/**
 * Абстрактный класс Vehicle — базовый транспорт.
 * 
 * Демонстрирует:
 * - АБСТРАКЦИЯ: абстрактный класс нельзя создать напрямую, он задаёт общую структуру
 * - ИНКАПСУЛЯЦИЯ: private и protected поля скрывают внутреннее состояние
 * - Реализация интерфейсов IMovable и IFuelable
 */
export abstract class Vehicle implements IMovable, IFuelable {
  // private — доступно ТОЛЬКО внутри этого класса (инкапсуляция)
  private _currentSpeed: number = 0;
  private _fuelLevel: number = 100;
  private _isEngineRunning: boolean = false;

  // protected — доступно в этом классе И в наследниках
  protected readonly brand: string;
  protected readonly model: string;
  protected readonly year: number;
  protected readonly maxSpeed: number;

  // public конструктор — доступен всем
  constructor(brand: string, model: string, year: number, maxSpeed: number) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.maxSpeed = maxSpeed;
  }

  // --- Геттеры (инкапсуляция: контролируемый доступ к private полям) ---

  public get currentSpeed(): number {
    return this._currentSpeed;
  }

  public get fuelLevel(): number {
    return this._fuelLevel;
  }

  public get isEngineRunning(): boolean {
    return this._isEngineRunning;
  }

  // --- Публичные методы ---

  /** Запустить двигатель */
  public startEngine(): void {
    if (this._isEngineRunning) {
      console.log(`  ⚠ Двигатель ${this.getFullName()} уже запущен`);
      return;
    }
    if (this._fuelLevel <= 0) {
      console.log(`  ✖ ${this.getFullName()} — нет топлива!`);
      return;
    }
    this._isEngineRunning = true;
    console.log(`  ✔ ${this.getFullName()} — двигатель запущен`);
  }

  /** Заглушить двигатель */
  public stopEngine(): void {
    if (!this._isEngineRunning) {
      console.log(`  ⚠ Двигатель ${this.getFullName()} уже заглушен`);
      return;
    }
    this._currentSpeed = 0;
    this._isEngineRunning = false;
    console.log(`  ✔ ${this.getFullName()} — двигатель заглушен`);
  }

  /** Начать движение (реализация IMovable) */
  public move(): void {
    if (!this._isEngineRunning) {
      console.log(`  ✖ ${this.getFullName()} — сначала заведите двигатель!`);
      return;
    }
    // Скорость зависит от типа транспорта (полиморфизм через getAcceleration)
    this._currentSpeed = Math.min(this._currentSpeed + this.getAcceleration(), this.maxSpeed);
    this._fuelLevel = Math.max(this._fuelLevel - this.getFuelConsumption(), 0);
    console.log(`  → ${this.getFullName()} едет со скоростью ${this._currentSpeed} км/ч (топливо: ${this._fuelLevel.toFixed(1)}%)`);
  }

  /** Остановиться (реализация IMovable) */
  public stop(): void {
    if (this._currentSpeed === 0) {
      console.log(`  ⚠ ${this.getFullName()} уже стоит`);
      return;
    }
    this._currentSpeed = 0;
    console.log(`  ■ ${this.getFullName()} остановился`);
  }

  /** Заправить (реализация IFuelable) */
  public refuel(amount: number): void {
    if (amount <= 0) {
      console.log(`  ✖ Некорректное количество топлива`);
      return;
    }
    this._fuelLevel = Math.min(this._fuelLevel + amount, 100);
    console.log(`  ⛽ ${this.getFullName()} заправлен до ${this._fuelLevel.toFixed(1)}%`);
  }

  /** Получить полное имя транспорта */
  public getFullName(): string {
    return `${this.brand} ${this.model} (${this.year})`;
  }

  // --- Абстрактные методы (АБСТРАКЦИЯ: наследники ОБЯЗАНЫ реализовать) ---

  /** Ускорение — зависит от типа транспорта */
  protected abstract getAcceleration(): number;

  /** Расход топлива — зависит от типа транспорта */
  protected abstract getFuelConsumption(): number;

  /** Вывести информацию о транспорте */
  public abstract displayInfo(): void;
}
