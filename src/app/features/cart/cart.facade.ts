import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  Subject,
  catchError,
  map,
  merge,
  of,
  shareReplay,
  startWith,
  switchMap,
  tap,
} from 'rxjs';

import { CartApi } from '../../core/api/cart.api';
import {
  Cart,
  CartItem,
  MAX_ITEM_QUANTITY,
  MIN_ITEM_QUANTITY,
  cartItemCount,
  cartTotalMinor,
  lineTotalMinor,
} from '../../core/models/cart.model';

export interface CartLine {
  readonly item: CartItem;
  /** The cost of a line including quantity, in cents. */
  readonly totalMinor: number;
}

export interface CartLoading {
  readonly status: 'loading';
}

export interface CartFailure {
  readonly status: 'error';
}

export interface CartReady {
  readonly status: 'ready';
  readonly lines: readonly CartLine[];
  /** The total cost of the cart, in cents. */
  readonly totalMinor: number;
}

/** An empty cart is `ready` with no lines. */
export type CartState = CartLoading | CartFailure | CartReady;

export type CartOperationResult = 'ok' | 'failed';

const LOADING_STATE: CartLoading = { status: 'loading' };
const ERROR_STATE: CartFailure = { status: 'error' };

/** From the catalogue a product is added one at a time — quantity is changed in the cart. */
const ADDED_QUANTITY = 1;

@Injectable({ providedIn: 'root' })
export class CartFacade {
  private readonly api = inject(CartApi);

  private readonly reloadRequests = new BehaviorSubject<void>(undefined);

  /** The cart comes back in the response to a change — no second request for it. */
  private readonly changedCarts = new Subject<Cart>();

  readonly state$: Observable<CartState> = merge(
    this.reloadRequests.pipe(switchMap(() => this.loadCart())),
    this.changedCarts.pipe(map(toReadyState)),
  ).pipe(shareReplay({ bufferSize: 1, refCount: true }));

  addItem(productId: string): Observable<CartOperationResult> {
    return this.applyChange(this.api.addItem(productId, ADDED_QUANTITY));
  }

  /** A quantity below the minimum means "remove the line", above the maximum we clamp. */
  changeQuantity(productId: string, quantity: number): Observable<CartOperationResult> {
    if (quantity < MIN_ITEM_QUANTITY) {
      return this.removeItem(productId);
    }

    const allowedQuantity = Math.min(quantity, MAX_ITEM_QUANTITY);

    return this.applyChange(this.api.updateQuantity(productId, allowedQuantity));
  }

  removeItem(productId: string): Observable<CartOperationResult> {
    return this.applyChange(this.api.removeItem(productId));
  }

  /**
   * A snapshot for the header badge: taken once, does not follow cart changes.
   * `null` — the cart has not loaded; showing zero in that case is wrong, the person may
   * well have items in it.
   */
  itemCountSnapshot(): Observable<number | null> {
    return this.api.fetchCart().pipe(
      map(cartItemCount),
      catchError(() => of(null)),
    );
  }

  private loadCart(): Observable<CartState> {
    return this.api.fetchCart().pipe(
      map(toReadyState),
      startWith(LOADING_STATE),
      catchError(() => of(ERROR_STATE)),
    );
  }

  private applyChange(change$: Observable<Cart>): Observable<CartOperationResult> {
    return change$.pipe(
      tap((cart) => this.changedCarts.next(cart)),
      map(() => 'ok' as const),
      catchError(() => of('failed' as const)),
    );
  }
}

function toReadyState(cart: Cart): CartState {
  return {
    status: 'ready',
    lines: cart.items.map(toCartLine),
    totalMinor: cartTotalMinor(cart),
  };
}

function toCartLine(item: CartItem): CartLine {
  return { item, totalMinor: lineTotalMinor(item) };
}
