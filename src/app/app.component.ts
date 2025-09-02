import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { ROUTE_LINKS } from './app.routes';
import { CartBadgeComponent } from './features/cart/cart-badge.component';
import { TranslatePipe } from './shared/translate.pipe';

@Component({
  selector: 'shop-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CartBadgeComponent, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main-content">{{ 'app.skipToContent' | translate }}</a>

    <header class="app-header">
      <div class="app-header__inner container">
        <a class="app-header__brand" [routerLink]="links.catalog">
          {{ 'app.brand' | translate }}
        </a>

        <nav class="app-header__nav" [attr.aria-label]="'app.nav.label' | translate">
          <a
            class="app-header__link"
            [routerLink]="links.catalog"
            routerLinkActive="app-header__link--active"
          >
            {{ 'app.nav.catalog' | translate }}
          </a>
          <a
            class="app-header__link"
            [routerLink]="links.cart"
            routerLinkActive="app-header__link--active"
          >
            {{ 'app.nav.cart' | translate }}
          </a>
        </nav>

        <shop-cart-badge />
      </div>
    </header>

    <main class="app-main container" id="main-content">
      <router-outlet />
    </main>

    <footer class="app-footer">
      <div class="container">{{ 'app.footer.rights' | translate }}</div>
    </footer>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .app-header {
      border-bottom: 1px solid var(--color-border);
      background: var(--color-surface);
    }

    .app-header__inner {
      display: flex;
      align-items: center;
      gap: var(--space-l);
      padding-block: var(--space-m);
    }

    .app-header__brand {
      color: var(--color-text);
      font-size: var(--font-size-subtitle);
      font-weight: 700;
      letter-spacing: -0.01em;
      text-decoration: none;
    }

    .app-header__nav {
      display: flex;
      gap: var(--space-m);
      margin-right: auto;
    }

    .app-header__link {
      color: var(--color-text-muted);
      text-decoration: none;
    }

    .app-header__link:hover,
    .app-header__link--active {
      color: var(--color-text);
    }

    .app-main {
      flex: 1 0 auto;
      padding-block: var(--space-xl);
    }

    .app-footer {
      border-top: 1px solid var(--color-border);
      padding-block: var(--space-l);
      color: var(--color-text-muted);
      font-size: var(--font-size-small);
    }
  `,
})
export class AppComponent {
  protected readonly links = ROUTE_LINKS;
}
