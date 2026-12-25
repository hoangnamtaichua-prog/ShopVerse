// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { Module } from '@nestjs/common';
import type { TaxStrategy } from '@shopverse/sdk';

/**
 * Thailand's general VAT rate.
 *
 * The Revenue Department's standard rate is 10%, but the reduced 7% rate has
 * been extended repeatedly and is currently in force. The most recent
 * extension runs through **30 September 2027**; after that date the statutory
 * 10% applies unless the reduction is extended again.
 *
 * Kept as a named constant (rather than a literal buried in the computation)
 * so the review date and the rate itself are easy to find and update.
 *
 * @see https://www.rd.go.th/english/6045.html
 */
export const VAT_RATE = 0.07;

/** Date on which the current 7% VAT reduction is scheduled to expire. */
export const VAT_RATE_REVIEW_DATE = '2027-09-30';

/**
 * Round a THB amount to satang (2 decimal places).
 *
 * Uses `Math.round` on a scaled value to avoid the classic binary floating
 * point drift (e.g. `0.1 + 0.2`), which matters because Thai VAT is quoted
 * and invoiced to the satang.
 */
function roundToSatang(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

/**
 * Thailand VAT TaxStrategy — flat 7% VAT on the taxable amount.
 *
 * `mode: 'single'` means only one region pack may be active at a time; enable
 * this pack in `backend/plugins.config.ts` and disable any other region pack
 * (e.g. `shopverse-india`, `shopverse-us`) first.
 */
export const thailandVatTaxStrategy: TaxStrategy = {
  meta: {
    id: 'thailand-vat',
    name: 'Thailand VAT',
    mode: 'single',
  },
  compute(amount: number): number {
    if (!Number.isFinite(amount) || amount <= 0) {
      return 0;
    }
    return roundToSatang(amount * VAT_RATE);
  },
};

@Module({})
export class ShopverseThailandPluginModule {}