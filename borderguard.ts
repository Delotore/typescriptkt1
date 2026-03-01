import { visa } from "./visa";

export class borderGuard {
  private _visa: visa;

  constructor(visa: visa) {
    this._visa = visa;
  }

  public get country(): string {
    return this._visa._country;
  }

  public get isValid(): boolean {
    return this._visa._isValid;
  }

  public get year(): number {
    return this._visa._year;
  }

  CheckVisa(): string {
    if (this.country !== "Арстоцка" && this.country !== "Орбистан") {
      return "Враждебная страна";
    }
    if (!this.isValid) {
      return "ПОДДЕЛКА";
    }
    if (this.year < 2026 - 5) {
      return "Некорректный год выпуска";
    }
    return "Валидная виза";
  }
}
