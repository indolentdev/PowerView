import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { NGXLogger } from 'ngx-logger';

import { Moment } from 'moment'
import * as moment from 'moment';

import { TopComponent } from './components/top/top.component';
import { RouterOutlet } from '@angular/router';
import { LoadingBarModule } from '@ngx-loading-bar/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterOutlet, LoadingBarModule, TopComponent]
})
export class AppComponent {
  constructor(private log: NGXLogger, public translate: TranslateService) {
    translate.addLangs(['en', 'da']);
    translate.setFallbackLang('en');

    const browserLang = translate.getBrowserLang() ?? 'en';
    this.log.info("Browser language:", browserLang);
    var lang = browserLang.match(/en|da/) ? browserLang : 'en';
    this.log.info("Applying language:", lang);
    translate.use(lang);
    moment.locale(lang);
  }

}
