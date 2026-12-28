import { ApplicationConfig, LOCALE_ID, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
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

export const translateProviders = () => [
  provideTranslateService({ loader: provideTranslateHttpLoader() })
];

export class DynamicLocaleId extends String {
  constructor(protected service: TranslateService) {
    super('');
  }

  toString() {
    return this.service.currentLang() ?? '';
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
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
    provideLoadingBarInterceptor(),
    // use mock backend if env variable is set
    ...(environment.useMockBackend == true
      ? [{ provide: HTTP_INTERCEPTORS, useClass: MockHttpInterceptor, multi: true }]
      : []),
    { provide: LOCALE_ID, useClass: DynamicLocaleId, deps: [TranslateService] },
    ...translateProviders(),
    importProvidersFrom(
      LoggerModule.forRoot({ level: NgxLoggerLevel.DEBUG }),
      MatMomentDateModule
    )
  ]
};
