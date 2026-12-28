import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { SeriesMeasureKindsTableComponent } from '../series-measure-kinds-table/series-measure-kinds-table.component';
import { HelpSeriesDescriptionsTableComponent } from '../help-series-descriptions-table/help-series-descriptions-table.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-help-series-descriptions',
    templateUrl: './help-series-descriptions.component.html',
    styleUrls: ['./help-series-descriptions.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, SeriesMeasureKindsTableComponent, HelpSeriesDescriptionsTableComponent]
})
export class HelpSeriesDescriptionsComponent implements OnInit {

  constructor() { 
  }

  ngOnInit(): void {
  }
}
