import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { of } from 'rxjs';
import { ObisTranslateService } from '../../../services/obis-translate.service';

import { mock, instance, when, verify } from 'ts-mockito';

import { HistoryStatusTableComponent } from './history-status-table.component';

describe('HistoryStatusTableComponent', () => {
  let component: HistoryStatusTableComponent;
  let fixture: ComponentFixture<HistoryStatusTableComponent>;

  let log = mock(NGXLogger);    

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [HistoryStatusTableComponent, BrowserAnimationsModule,
        MatSortModule,
        MatTableModule],
    providers: [
        ...translateProviders(),
        { provide: NGXLogger, useValue: instance(log) },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();

    fixture = TestBed.createComponent(HistoryStatusTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
