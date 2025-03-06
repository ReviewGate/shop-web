import { InjectionToken, inject } from '@angular/core';

import { DOCUMENT } from './document.token';

/** There is no window on the server — the factory returns `null`, and the consumer must check. */
export const WINDOW = new InjectionToken<Window | null>('WINDOW', {
  providedIn: 'root',
  factory: () => inject(DOCUMENT).defaultView,
});
