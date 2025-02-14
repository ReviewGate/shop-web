import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((error: unknown) => {
  // Without the log a bootstrap failure looks like a blank screen in production.
  console.error('Failed to start the application', error);
});
