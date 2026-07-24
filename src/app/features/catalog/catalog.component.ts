import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';

import { Product } from '../../core/models/product.model';
import { MoneyPipe } from '../../shared/money.pipe';
import { TranslatePipe } from '../../shared/translate.pipe';
import { CartOperationResult } from '../cart/cart.facade';
import { CatalogFilterComponent } from './catalog-filter.component';
import { CatalogFacade, CatalogState } from './catalog.facade';

/** Roughly this many cards fit above the fold. */
const SKELETON_CELLS = [0, 1, 2, 3, 4, 5];

@Component({
  selector: 'shop-catalog',
  imports: [AsyncPipe, MoneyPipe, TranslatePipe, CatalogFilterComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  private readonly facade = inject(CatalogFacade);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly state$: Observable<CatalogState> = this.facade.state$;
  protected readonly initialSearchQuery = this.facade.initialSearchQuery;
  protected readonly skeletonCells = SKELETON_CELLS;

  protected readonly addedProductId = signal<string | null>(null);

  /** Adding failed — we show a warning under the card. */
  protected readonly failedProductId = signal<string | null>(null);

  protected onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.facade.search(input.value);
  }

  protected onBrandSelected(brand: string | null): void {
    this.facade.filterByBrand(brand);
  }

  protected onRetry(): void {
    this.facade.retry();
  }

  protected onAddToCart(product: Product): void {
    this.facade
      .addToCart(product.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => this.applyAddResult(product.id, result));
  }

  private applyAddResult(productId: string, result: CartOperationResult): void {
    this.addedProductId.set(result === 'ok' ? productId : null);
    this.failedProductId.set(result === 'failed' ? productId : null);
  }
}
