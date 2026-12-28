import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { mock, instance, when, verify } from 'ts-mockito';

import { HelpSeriesDescriptionsComponent } from './help-series-descriptions.component';
import { HelpSeriesDescriptionsTableComponent } from '../help-series-descriptions-table/help-series-descriptions-table.component';
import { SeriesMeasureKindsTableComponent } from '../series-measure-kinds-table/series-measure-kinds-table.component';

describe('HelpSeriesDescriptionsComponent', () => {
  let component: HelpSeriesDescriptionsComponent;
  let fixture: ComponentFixture<HelpSeriesDescriptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [HelpSeriesDescriptionsComponent, HelpSeriesDescriptionsTableComponent, SeriesMeasureKindsTableComponent, BrowserAnimationsModule,
        MatTableModule],
    providers: [
        ...translateProviders(),provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpSeriesDescriptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
