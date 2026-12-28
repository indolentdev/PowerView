import { APP_BASE_HREF } from '@angular/common';

import { NGXLogger } from 'ngx-logger';

import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { TopComponent } from './components/top/top.component';
import { translateProviders } from "./app.config";

import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { LoadingBarModule } from '@ngx-loading-bar/core';

import { mock, instance, when, verify, anyString } from 'ts-mockito';

const TRANSLATIONS_EN = require('../assets/i18n/en.json');
const TRANSLATIONS_DA = require('../assets/i18n/da.json');

describe('AppComponent', () => {
  let log = mock(NGXLogger);    

  let translate: TranslateService;
  let http: HttpTestingController;

  const routes: Routes = [
//    { path: 'home', component: XxxComponent }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AppComponent, TopComponent, RouterModule.forRoot(routes, {}),
        MatMenuModule,
        MatButtonModule,
        MatTableModule,
        LoadingBarModule],
    providers: [
        ...translateProviders(),
        { provide: APP_BASE_HREF, useValue: '/' },
        { provide: NGXLogger, useValue: instance(log) },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
}).compileComponents();

    translate = TestBed.inject(TranslateService);
    http = TestBed.inject(HttpTestingController);
  });
  it('should create the app', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });
  it('should contain app-top tag', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('app-top')).toBeTruthy();
  });
  it('should contain router-outlet tag', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('app-top')).toBeTruthy();
  });
});
