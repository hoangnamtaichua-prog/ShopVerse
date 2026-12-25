# @shopverse/plugin-thailand

Thailand region pack for ShopVerse. Registers a flat **7% VAT**
`TaxStrategy` (`meta.id: 'thailand-vat'`, `mode: 'single'`).

Source-available under [Business Source License 1.1](../../../LICENSE).

## Enabling the pack

`TaxStrategy` is **single-mode** — only one region pack may be active at a
time. Before enabling Thailand, disable any other region pack
(`shopverse-india`, `shopverse-us`) in `backend/plugins.config.ts`:

```ts
// backend/plugins.config.ts
{ name: 'shopverse-india',    enabled: false },
{ name: 'shopverse-us',       enabled: false },
{ name: 'shopverse-thailand', enabled: true  },
```

The pack ships **disabled by default** (`enabled: false`) so a fresh global
store falls back to `StoreSettings.taxRate` until an operator opts in.

## VAT rate

Thailand's statutory VAT rate is **10%**, but the reduced **7%** rate has been
extended repeatedly and is currently in force. The most recent extension runs
through **30 September 2027**; after that date the statutory 10% applies unless
the reduction is extended again.

The rate lives in a named constant so the review date is easy to find:

```ts
export const VAT_RATE = 0.07;
export const VAT_RATE_REVIEW_DATE = '2027-09-30';
```

VAT is computed on the taxable amount and rounded to **satang** (2 decimal
places).

## Currency and locale

Thai Baht is **THB**, and the Thai locale is **`th-TH`**. Format amounts with
the standard `Intl` API rather than hand-rolled string concatenation:

```ts
new Intl.NumberFormat('th-TH', {
  style: 'currency',
  currency: 'THB',
}).format(1234.5);
// => "฿1,234.50"
```

## Address structure (operator guidance)

Thai addresses are written from the smallest unit to the largest:

```
house number / moo (village) / soi (lane) / road
subdistrict (tambon)
district (amphoe)
province (changwat)
postal code
```

- **Postal code:** exactly **5 digits** (e.g. `10110`).
- **Province / district / subdistrict:** three-level administrative hierarchy
  (changwat → amphoe → tambon).

This pack does **not** ship an address-validation contract; the above is
operator guidance for storefront forms and checkout copy.

## Non-goals (roadmap items, not this pack)

- **e-Tax invoice format** — Thai Revenue Department e-Tax invoice XML is out
  of scope.
- **Category-based VAT exemptions** — the pack applies a single flat rate; no
  per-category exemption table.
- **PromptPay gateway** — payment gateways are out of scope for region packs.

## Tests

```bash
npm test
```