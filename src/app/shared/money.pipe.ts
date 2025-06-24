import { Pipe, PipeTransform } from '@angular/core';

const MINOR_UNITS_IN_MAJOR = 100;
const MINOR_DIGITS = 2;
const MONEY_LOCALE = 'en-US';
const CURRENCY_SIGN = '$';
const MINUS_SIGN = '−';
/** The decimal point is a constant: ADR-005 fixes the format, so it does not follow the locale. */
const DECIMAL_POINT = '.';

/**
 * Integer cents → "$1,299.00". The only place where the amount is divided by 100: the result
 * goes straight into a string and never returns to the arithmetic (ADR-005).
 */
@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(amountMinor: number): string {
    const totalMinor = Math.trunc(amountMinor);
    const sign = totalMinor < 0 ? MINUS_SIGN : '';
    const absoluteMinor = Math.abs(totalMinor);

    const major = Math.floor(absoluteMinor / MINOR_UNITS_IN_MAJOR);
    const minor = absoluteMinor % MINOR_UNITS_IN_MAJOR;

    const majorText = major.toLocaleString(MONEY_LOCALE);
    const minorText = String(minor).padStart(MINOR_DIGITS, '0');

    return `${sign}${CURRENCY_SIGN}${majorText}${DECIMAL_POINT}${minorText}`;
  }
}
