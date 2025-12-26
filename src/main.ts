import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .then(() => {
    // Mark body as loaded to trigger CSS entrance animations
    if (document && document.body) {
      document.body.classList.add('app-loaded');
    }
  })
  .catch((err) => console.error(err));
