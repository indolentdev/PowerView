import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

import { TranslatePipe } from '@ngx-translate/core';
import { MatTableModule } from '@angular/material/table';

@Component({
    selector: 'app-series-measure-kinds-table',
    templateUrl: './series-measure-kinds-table.component.html',
    styleUrls: ['./series-measure-kinds-table.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, MatTableModule]
})
export class SeriesMeasureKindsTableComponent implements OnInit {
  displayedColumns = ['name', 'associatedTo', 'description', 'hint'];
  dataSource = new MatTableDataSource<any>([]);

  measureKinds = ['current', 'cumulative', 'entryAverage', 'entryDifference', 'periodDifference', 'netEntryDifference', 'hourlyPeriod', 'quarterPeriod', 'deviation'];

  constructor() { }

  ngOnInit(): void {
    this.refresh();
  }

  private refresh(): void {
    if (this.dataSource != null) {
      this.dataSource.data = this.measureKinds;
    }
  }
  
}