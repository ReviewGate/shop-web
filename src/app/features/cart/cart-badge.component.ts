import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { ROUTE_LINKS } from '../../app.routes';
import { TranslatePipe } from '../../shared/translate.pipe';
import { CartFacade } from './cart.facade';

export type CartBadgeSize = 'regular' | 'compact';

/** How long the badge "bump" lasts after a quantity change, in ms. */
const BUMP_DURATION_MS = 300;

@Component({
  selector: 'shop-cart-badge',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './cart-badge.component.html',
  styleUrl: './cart-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartBadgeComponent implements OnInit {
  private readonly facade = inject(CartFacade);
  private readonly destroyRef = inject(DestroyRef);

  readonly size = input<CartBadgeSize>('regular');

  protected readonly links = ROUTE_LINKS;
  protected readonly itemCount = signal<number | null>(null);
  protected readonly bumped = signal(false);

  ngOnInit(): void {
    // The badge follows the cart and bumps on every change of the number.
    this.facade.itemCount$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((count) => {
      this.itemCount.set(count);
      this.triggerBump();
    });
  }

  private triggerBump(): void {
    this.bumped.set(true);
    setTimeout(() => this.bumped.set(false), BUMP_DURATION_MS);
  }
}
