/**
 * Интерфейс IFuelable — описывает объект, который потребляет топливо.
 * Демонстрирует АБСТРАКЦИЮ: отделяем "что" от "как".
 */
export interface IFuelable {
  // Текущий уровень топлива (0–100%)
  readonly fuelLevel: number;

  // Заправить транспорт
  refuel(amount: number): void;
}
