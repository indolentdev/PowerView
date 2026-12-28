import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { mock, instance, when, verify } from 'ts-mockito';

import { SeriesMeasureKindsTableComponent } from './series-measure-kinds-table.component';

describe('SeriesMeasureKindsTableComponent', () => {
  let component: SeriesMeasureKindsTableComponent;
  let fixture: ComponentFixture<SeriesMeasureKindsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [SeriesMeasureKindsTableComponent, BrowserAnimationsModule,
        MatTableModule],
    providers: [
        ...translateProviders(),provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeriesMeasureKindsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
