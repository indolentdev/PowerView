import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { mock, instance, when, verify } from 'ts-mockito';

import { HelpSeriesDescriptionsTableComponent } from './help-series-descriptions-table.component';

describe('HelpSeriesDescriptionsTableComponent', () => {
  let component: HelpSeriesDescriptionsTableComponent;
  let fixture: ComponentFixture<HelpSeriesDescriptionsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [HelpSeriesDescriptionsTableComponent, BrowserAnimationsModule,
        MatTableModule],
    providers: [
        ...translateProviders(),provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpSeriesDescriptionsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
