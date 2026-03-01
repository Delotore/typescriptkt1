"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.borderGuard = void 0;
var borderGuard = /** @class */ (function () {
    function borderGuard(visa) {
        this._visa = visa;
    }
    Object.defineProperty(borderGuard.prototype, "country", {
        get: function () {
            return this._visa._country;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(borderGuard.prototype, "isValid", {
        get: function () {
            return this._visa._isValid;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(borderGuard.prototype, "year", {
        get: function () {
            return this._visa._year;
        },
        enumerable: false,
        configurable: true
    });
    borderGuard.prototype.CheckVisa = function () {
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
    };
    return borderGuard;
}());
exports.borderGuard = borderGuard;
