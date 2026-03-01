export class visa {
  readonly _country: string;
  readonly _isValid: boolean;
  readonly _year: number;

  constructor(country: string, isValid: boolean, year: number) {
    this._country = country;
    this._isValid = isValid;
    this._year = year;
  }

  ShowInfo(): void {
    console.log(this._country, this._isValid, this._year);
  }
}
