import { Component, OnInit,ViewChild, Input } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory } from "../../../app.config";
import { MatTableModule } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { of } from 'rxjs';

import { provideHighcharts } from 'highcharts-angular';
import { mock, instance, when, verify } from 'ts-mockito';

import { ProfileGraphComponent } from './profile-graph.component';
import { Profile } from '../../../model/profile';
import { ProfileSerie } from '../../../model/profileSerie';

describe('ProfileGraphComponent', () => {
  let testHostComponent: TestHostComponent;
  let testHostFixture: ComponentFixture<TestHostComponent>;  

  let log = mock(NGXLogger);    

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
    imports: [TestHostComponent, TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        })],
    providers: [
        provideHighcharts({ modules: () => [import('highcharts/esm/highcharts-more')] }),
        { provide: NGXLogger, useValue: instance(log) },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  }));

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

  it('should render a chart including highcharts-more series', async () => {
    const serie = new ProfileSerie();
    serie.label = 'Energy';
    serie.obisCode = '1.0.1.8.0.255';
    serie.values = [1, 2, 3];
    serie.deviationValues = [[0, 2], [1, 3], [2, 4]];
    const profile = new Profile();
    profile.title = 'Title';
    profile.categories = ['2026-01-01T00:00:00Z', '2026-01-01T01:00:00Z', '2026-01-01T02:00:00Z'];
    profile.series = [serie];

    testHostComponent.setProfileGraph(profile);
    const graph = testHostFixture.debugElement.children[0].componentInstance as ProfileGraphComponent;
    graph.ngOnInit();
    testHostFixture.detectChanges();

    const el: HTMLElement = testHostFixture.nativeElement;
    for (let i = 0; i < 50 && !el.querySelector('.highcharts-container'); i++) {
      await new Promise(r => setTimeout(r, 100));
    }
    expect(el.querySelector('.highcharts-container')).not.toBeNull();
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
