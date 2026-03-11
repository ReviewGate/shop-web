import { Pipe, PipeTransform, inject } from '@angular/core';

import { I18nService, MessageParams } from './i18n.service';

/** The pipe is pure: the dictionary does not change within a session, so recomputing is pointless. */
@Pipe({ name: 'translate' })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: string, params?: MessageParams): string {
    return this.i18n.t(key, params);
  }
}
