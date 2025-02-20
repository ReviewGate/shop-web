export interface Product {
  readonly id: string;
  readonly title: string;
  readonly brand: string;
  readonly priceMinor: number;
  /** The price before the discount, in cents. `null` — no struck-through price is shown. */
  readonly oldPriceMinor: number | null;
  readonly imageUrl: string;
  readonly isAvailable: boolean;
}
