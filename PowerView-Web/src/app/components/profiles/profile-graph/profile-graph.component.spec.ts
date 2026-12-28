import { Component, OnInit,ViewChild, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { translateProviders } from "../../../app.config";
import { MatTableModule } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { of } from 'rxjs';

import { provideHighcharts } from 'highcharts-angular';
import { mock, instance, when, verify } from 'ts-mockito';

import { ProfileGraphComponent } from './profile-graph.component';
import { Profile } from '../../../model/profile';

describe('ProfileGraphComponent', () => {
  let testHostComponent: TestHostComponent;
  let testHostFixture: ComponentFixture<TestHostComponent>;  

  let log = mock(NGXLogger);    

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [TestHostComponent, ],
    providers: [
        ...translateProviders(),
        provideHighcharts({ instance: () => import('highcharts/esm/highcharts.js') as any, modules: () => [import('highcharts/esm/highcharts-more.js')] }),
        { provide: NGXLogger, useValue: instance(log) },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  });

  beforeEach(() => {
    testHostFixture = TestBed.createComponent(TestHostComponent);
    testHostComponent = testHostFixture.componentInstance;
    testHostFixture.detectChanges();
  });

  it('should create', () => {
    testHostComponent.setProfileGraph(new Profile);
    testHostFixture.detectChanges();

    expect(testHostComponent).toBeTruthy();
  });

  @Component({
    selector: `host-component`,
    template: `<app-profile-graph [profileGraph]="profileGraph" [timeFormat]="timeFormat"></app-profile-graph>`,
    imports: [ProfileGraphComponent]
})
  class TestHostComponent {
    profileGraph: Profile;
    timeFormat: string;

    constructor() {
      this.profileGraph = new Profile;
      this.timeFormat = "LT";
    }

    setProfileGraph(pg: Profile) {
      this.profileGraph = pg;
    }

    setTimeFormat(tf: string) {
      this.timeFormat = tf;
    }
}
});
