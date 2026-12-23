// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import { ruRU } from './ru';

/**
 * This is a short registration example as requested in Issue #29.
 * It demonstrates how to register the Russian dictionary for price alerts.
 * 
 * Usage:
 * ```ts
 * import { registerPriceAlertLocalization } from '@/plugins/price-alerts/i18n/example';
 * registerPriceAlertLocalization();
 * ```
 */
export function registerPriceAlertLocalization() {
  registerTranslations('ru-RU', ruRU);
}