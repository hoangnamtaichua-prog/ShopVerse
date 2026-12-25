// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  thailandVatTaxStrategy,
  VAT_RATE,
  VAT_RATE_REVIEW_DATE,
} from './shopverse-thailand.module';

describe('thailandVatTaxStrategy', () => {
  it('exposes the expected metadata', () => {
    expect(thailandVatTaxStrategy.meta.id).toBe('thailand-vat');
    expect(thailandVatTaxStrategy.meta.mode).toBe('single');
  });

  it('uses the documented 7% VAT rate', () => {
    expect(VAT_RATE).toBe(0.07);
    expect(VAT_RATE_REVIEW_DATE).toBe('2027-09-30');
  });

  it('applies 7% VAT to a taxable amount', () => {
    expect(thailandVatTaxStrategy.compute(100)).toBe(7);
    expect(thailandVatTaxStrategy.compute(1000)).toBe(70);
  });

  it('rounds to satang (2 decimal places)', () => {
    // 99.99 * 0.07 = 6.9993 -> 7.00
    expect(thailandVatTaxStrategy.compute(99.99)).toBe(7);
    // 33.33 * 0.07 = 2.3331 -> 2.33
    expect(thailandVatTaxStrategy.compute(33.33)).toBe(2.33);
    // 1.05 * 0.07 = 0.0735 -> 0.07
    expect(thailandVatTaxStrategy.compute(1.05)).toBe(0.07);
  });

  it('returns zero for a zero amount', () => {
    expect(thailandVatTaxStrategy.compute(0)).toBe(0);
  });

  it('returns zero for negative or non-finite amounts', () => {
    expect(thailandVatTaxStrategy.compute(-100)).toBe(0);
    expect(thailandVatTaxStrategy.compute(Number.NaN)).toBe(0);
    expect(thailandVatTaxStrategy.compute(Number.POSITIVE_INFINITY)).toBe(0);
  });
});