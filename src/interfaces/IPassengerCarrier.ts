/**
 * Интерфейс IPassengerCarrier — описывает транспорт, перевозящий пассажиров.
 * Ещё один пример АБСТРАКЦИИ через интерфейс.
 */
export interface IPassengerCarrier {
  // Максимальное количество пассажиров
  readonly maxPassengers: number;

  // Текущее количество пассажиров
  readonly passengerCount: number;

  // Посадить пассажиров
  boardPassengers(count: number): void;

  // Высадить пассажиров
  disembarkPassengers(count: number): void;
}
