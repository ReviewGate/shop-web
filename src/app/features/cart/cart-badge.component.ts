import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ROUTE_LINKS } from '../../app.routes';
import { TranslatePipe } from '../../shared/translate.pipe';
import { CartFacade } from './cart.facade';

export type CartBadgeSize = 'regular' | 'compact';

@Component({
  selector: 'shop-cart-badge',
  imports: [AsyncPipe, RouterLink, TranslatePipe],
  templateUrl: './cart-badge.component.html',
  styleUrl: './cart-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartBadgeComponent {
  private readonly facade = inject(CartFacade);

  readonly size = input<CartBadgeSize>('regular');

  protected readonly links = ROUTE_LINKS;

  /** The count is taken once, when the badge appears. */
  protected readonly itemCount$ = this.facade.itemCountSnapshot();
}
