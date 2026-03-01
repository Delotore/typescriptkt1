"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.visa = void 0;
var visa = /** @class */ (function () {
    function visa(country, isValid, year) {
        this._country = country;
        this._isValid = isValid;
        this._year = year;
    }
    visa.prototype.ShowInfo = function () {
        console.log(this._country, this._isValid, this._year);
    };
    return visa;
}());
exports.visa = visa;
