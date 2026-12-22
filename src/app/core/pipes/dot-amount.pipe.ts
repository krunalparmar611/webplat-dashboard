import { Pipe, PipeTransform } from '@angular/core';

/**
 * Formats a number the way the design shows it: 632000 -> "$632.000"
 * (dot as thousands separator, currency symbol prefix).
 */
@Pipe({ name: 'dotAmount' })
export class DotAmountPipe implements PipeTransform {
  transform(value: number | null | undefined, symbol = '$'): string {
    if (value === null || value === undefined || isNaN(value)) {
      return '';
    }
    const formatted = Math.round(value)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${symbol}${formatted}`;
  }
}
