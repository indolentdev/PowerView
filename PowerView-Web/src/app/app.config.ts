import { ApplicationConfig, LOCALE_ID, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { HttpClient, HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideHighcharts } from 'highcharts-angular';
import { LoggerModule, NgxLoggerLevel } from 'ngx-logger';
import { provideLoadingBarInterceptor } from '@ngx-loading-bar/http-client';
import localeDa from '@angular/common/locales/da';
import localeEnGB from '@angular/common/locales/en-GB';

import { environment } from '../environments/environment';
import { MockHttpInterceptor } from './mock-http.interceptor';
import { routes } from './app.routes';

registerLocaleData(localeDa);
registerLocaleData(localeEnGB);

// AoT requires an exported function for factories
export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient);
}

export class DynamicLocaleId extends String {
  constructor(protected service: TranslateService) {
    super('');
  }

  toString() {
    return this.service.currentLang;
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(routes),
    provideHighcharts({
      modules: () => [import('highcharts/esm/highcharts-more')]
    }),
    provideAnimations(),
    provideHttpClient(withInterceptorsFromDi()),
    provideLoadingBarInterceptor(),
    // use mock backend if env variable is set
    ...(environment.useMockBackend == true
      ? [{ provide: HTTP_INTERCEPTORS, useClass: MockHttpInterceptor, multi: true }]
      : []),
    { provide: LOCALE_ID, useClass: DynamicLocaleId, deps: [TranslateService] },
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: { provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [HttpClient] }
      }),
      LoggerModule.forRoot({ level: NgxLoggerLevel.DEBUG }),
      MatMomentDateModule
    )
  ]
};
