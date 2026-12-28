import { APP_BASE_HREF } from '@angular/common';
import { EventEmitter } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NGXLogger } from 'ngx-logger';
import { Observable, of } from 'rxjs';
import { MenuService } from '../../services/menu.service';
import { ProfilePageNameSet } from '../../model/profilePageNameSet';

import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../app.config";
import { RouterModule, Routes } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

import { TopComponent } from './top.component';

import { mock, instance, when, verify, anyString, reset } from 'ts-mockito';

describe('TopComponent', () => {
  let component: TopComponent;
  let fixture: ComponentFixture<TopComponent>;

  let log = mock(NGXLogger);
  let menuService: MenuService;
  let profileGraphPagesChange: EventEmitter<any>;

  const routes: Routes = [
    //    { path: 'home', component: XxxComponent }
  ];
    
  beforeEach(async () => {
    menuService = mock(MenuService);

    await TestBed.configureTestingModule({
    imports: [TopComponent, RouterModule.forRoot(routes, {}),
        MatMenuModule,
        MatButtonModule],
    providers: [
        ...translateProviders(),
        { provide: APP_BASE_HREF, useValue: '/' },
        { provide: NGXLogger, useValue: instance(log) },
        { provide: MenuService, useValue: instance(menuService) },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  });

  beforeEach(() => {
    profileGraphPagesChange = new EventEmitter();

    when(menuService.getProfileGraphPageChanges()).thenReturn(profileGraphPagesChange);
    when(menuService.getProfilePageNames(anyString())).thenReturn(of(new ProfilePageNameSet));

    fixture = TestBed.createComponent(TopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get day profile pages', () => {
    verify(menuService.getProfilePageNames("day"));
  });

  it('should get month profile pages', () => {
    verify(menuService.getProfilePageNames("month"));
  });

  it('should get year profile pages', () => {
    verify(menuService.getProfilePageNames("year"));
  });

  it('should get decade profile pages', () => {
    verify(menuService.getProfilePageNames("decade"));
  });

  it('should refresh pages on signal', () => {
    // Arrange

    // Act
    profileGraphPagesChange.emit();

    // Assert
    verify(menuService.getProfilePageNames(anyString())).times(2*4);  // 2 for ngOnInit and emit, 4 for day/month/year/decade
  });
});
