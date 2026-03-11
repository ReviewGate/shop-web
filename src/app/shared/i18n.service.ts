import { Injectable } from '@angular/core';

import { EN_MESSAGES } from './i18n.en';

export type MessageParams = Readonly<Record<string, string | number>>;

/** There is one dictionary for now — English; a second one is added here, templates stay untouched. */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly messages = EN_MESSAGES;

  t(key: string, params?: MessageParams): string {
    const message = this.messages[key];

    if (message === undefined) {
      // A missing key shows up in the UI as-is — the screen does not break because of it.
      return key;
    }

    return params === undefined ? message : interpolate(message, params);
  }
}

function interpolate(message: string, params: MessageParams): string {
  let text = message;

  for (const [name, value] of Object.entries(params)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }

  return text;
}
