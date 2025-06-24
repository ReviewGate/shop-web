export interface CartItem {
  readonly productId: string;
  readonly title: string;
  /** The unit price at the moment it was added, in cents. */
  readonly priceMinor: number;
  readonly quantity: number;
  readonly imageUrl: string;
}

export interface Cart {
  readonly items: readonly CartItem[];
}

/** Below the minimum means removing the line. */
export const MIN_ITEM_QUANTITY = 1;

// warehouse ceiling for a single line
export const MAX_ITEM_QUANTITY = 99;

export function lineTotalMinor(item: CartItem): number {
  return item.priceMinor * item.quantity;
}

export function cartTotalMinor(cart: Cart): number {
  return cart.items.reduce((total, item) => total + lineTotalMinor(item), 0);
}

export function cartItemCount(cart: Cart): number {
  return cart.items.reduce((count, item) => count + item.quantity, 0);
}
