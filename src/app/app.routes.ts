import { Routes } from '@angular/router';

// a route move is edited here, and the compiler fixes the consumers
export const ROUTE_SEGMENTS = {
  catalog: 'catalog',
  cart: 'cart',
} as const;

export const ROUTE_LINKS = {
  catalog: `/${ROUTE_SEGMENTS.catalog}`,
  cart: `/${ROUTE_SEGMENTS.cart}`,
} as const;

export const APP_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: ROUTE_LINKS.catalog },
  {
    path: ROUTE_SEGMENTS.catalog,
    loadComponent: () =>
      import('./features/catalog/catalog.component').then((m) => m.CatalogComponent),
  },
  {
    path: ROUTE_SEGMENTS.cart,
    loadComponent: () => import('./features/cart/cart.component').then((m) => m.CartComponent),
  },
  // An unknown address is usually an old link, so we send it to the catalogue.
  { path: '**', redirectTo: ROUTE_LINKS.catalog },
];
