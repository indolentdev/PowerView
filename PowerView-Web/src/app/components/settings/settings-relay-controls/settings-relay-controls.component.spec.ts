import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { of } from 'rxjs';
import { SettingsService } from '../../../services/settings.service';
import { DisconnectRuleSet } from '../../../model/disconnectRuleSet';
import { DisconnectRuleOptionSet } from '../../../model/disconnectRuleOptionSet';
import { mock, instance, when, verify } from 'ts-mockito';
import { SettingsRelayControlsTableComponent } from '../settings-relay-controls-table/settings-relay-controls-table.component';

import { SettingsRelayControlsComponent } from './settings-relay-controls.component';

describe('SettingsRelayControlsComponent', () => {
  let component: SettingsRelayControlsComponent;
  let fixture: ComponentFixture<SettingsRelayControlsComponent>;

  let log = mock(NGXLogger);    
  let settingsService = mock(SettingsService);
  let snackBar = mock(MatSnackBar);

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
    imports: [SettingsRelayControlsComponent, SettingsRelayControlsTableComponent, BrowserAnimationsModule,
        ReactiveFormsModule,
        MatInputModule,
        MatMenuModule,
        MatButtonModule,
        MatTableModule,
        MatSelectModule,
        MatSortModule,
        MatSnackBarModule],
    providers: [
        ...translateProviders(),
        { provide: NGXLogger, useValue: instance(log) },
        { provide: SettingsService, useValue: instance(settingsService) },
        { provide: MatSnackBar, useValue: instance(snackBar) },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  }));

  beforeEach(() => {
    when(settingsService.getDisconnectRules()).thenReturn(of(new DisconnectRuleSet()));
    when(settingsService.getDisconnectRuleOptions()).thenReturn(of(new DisconnectRuleOptionSet()));

    fixture = TestBed.createComponent(SettingsRelayControlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
