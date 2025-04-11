import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  Subject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  merge,
  of,
  shareReplay,
  startWith,
  switchMap,
  tap,
} from 'rxjs';

import { CatalogApi } from '../../core/api/catalog.api';
import { Product } from '../../core/models/product.model';
import { LOCAL_STORAGE } from '../../core/tokens/local-storage.token';
import { CartFacade, CartOperationResult } from '../cart/cart.facade';

export interface CatalogLoading {
  readonly status: 'loading';
}

export interface CatalogFailure {
  readonly status: 'error';
}

export interface CatalogReady {
  readonly status: 'ready';
  readonly products: readonly Product[];
}

/** An empty result is `ready` with no products; there is no separate state for it. */
export type CatalogState = CatalogLoading | CatalogFailure | CatalogReady;

const LOADING_STATE: CatalogLoading = { status: 'loading' };
const ERROR_STATE: CatalogFailure = { status: 'error' };

/** At 200 ms extra requests still went out, at 500 ms the lag was already noticeable. */
const SEARCH_DEBOUNCE_MS = 300;

const SEARCH_QUERY_STORAGE_KEY = 'shop.catalog.query';

@Injectable({ providedIn: 'root' })
export class CatalogFacade {
  private readonly api = inject(CatalogApi);
  private readonly cart = inject(CartFacade);
  private readonly storage = inject(LOCAL_STORAGE);

  readonly initialSearchQuery = this.storage.getItem(SEARCH_QUERY_STORAGE_KEY) ?? '';

  private readonly searchQueries = new BehaviorSubject<string>(this.initialSearchQuery);
  private readonly retryRequests = new Subject<void>();

  /** Input is held back and de-duplicated, while a retry after an error goes out at once with the same text. */
  private readonly requestedQueries$: Observable<string> = merge(
    this.searchQueries.pipe(debounceTime(SEARCH_DEBOUNCE_MS), distinctUntilChanged()),
    this.retryRequests.pipe(map(() => this.searchQueries.value)),
  );

  readonly state$: Observable<CatalogState> = this.requestedQueries$.pipe(
    tap((query) => this.rememberQuery(query)),
    switchMap((query) => this.loadProducts(query)),
    startWith(LOADING_STATE),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  search(query: string): void {
    this.searchQueries.next(query);
  }

  retry(): void {
    this.retryRequests.next();
  }

  addToCart(productId: string): Observable<CartOperationResult> {
    return this.cart.addItem(productId);
  }

  private loadProducts(query: string): Observable<CatalogState> {
    return this.api.searchProducts(query).pipe(
      map((products): CatalogState => ({ status: 'ready', products })),
      startWith(LOADING_STATE),
      catchError(() => of(ERROR_STATE)),
    );
  }

  private rememberQuery(query: string): void {
    this.storage.setItem(SEARCH_QUERY_STORAGE_KEY, query);
  }
}
