import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

import { ROUTE_LINKS } from '../../app.routes';
import { MAX_ITEM_QUANTITY } from '../../core/models/cart.model';
import { MoneyPipe } from '../../shared/money.pipe';
import { TranslatePipe } from '../../shared/translate.pipe';
import { CartFacade, CartLine, CartOperationResult, CartState } from './cart.facade';

@Component({
  selector: 'shop-cart',
  imports: [AsyncPipe, RouterLink, MoneyPipe, TranslatePipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  private readonly facade = inject(CartFacade);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly state$: Observable<CartState> = this.facade.state$;
  protected readonly links = ROUTE_LINKS;
  protected readonly maxQuantity = MAX_ITEM_QUANTITY;

  /** The last change did not reach the server. */
  protected readonly hasOperationError = signal(false);

  /** At one, "minus" removes the whole line — the facade takes care of that. */
  protected onDecrease(line: CartLine): void {
    this.runOperation(this.facade.changeQuantity(line.item.productId, line.item.quantity - 1));
  }

  protected onIncrease(line: CartLine): void {
    this.runOperation(this.facade.changeQuantity(line.item.productId, line.item.quantity + 1));
  }

  protected onRemove(line: CartLine): void {
    this.runOperation(this.facade.removeItem(line.item.productId));
  }

  private runOperation(operation$: Observable<CartOperationResult>): void {
    operation$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => this.hasOperationError.set(result === 'failed'));
  }
}
