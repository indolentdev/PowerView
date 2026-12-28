import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NGXLogger } from 'ngx-logger';
import { GaugesService } from '../../../services/gauges.service';
import { GaugeValueGroupSet } from '../../../model/gaugeValueGroupSet';

import { GaugesTableComponent } from '../gauges-table/gauges-table.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-guages-latest',
    templateUrl: './gauges-latest.component.html',
    styleUrls: ['./gauges-latest.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, GaugesTableComponent]
})
export class GaugesLatestComponent implements OnInit {
  gaugeValueGroupSet?: GaugeValueGroupSet;

  constructor(private log: NGXLogger, private gaugesService: GaugesService) {
  }

  ngOnInit() {
    this.getGuageValues();
  }

  getGuageValues(): void {
    this.gaugesService.getLatestGaugeValues().subscribe(x => { 
      this.gaugeValueGroupSet = x; 
    });
  }

}
