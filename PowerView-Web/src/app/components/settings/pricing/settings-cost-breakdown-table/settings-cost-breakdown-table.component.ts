import { Component, OnInit, ViewChild, Input, Output, OnChanges, SimpleChanges, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { MatSort, MatSortable } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { CostBreakdown } from '../../../../model/costBreakdown';
import { CostBreakdownPeriod } from 'src/app/model/costBreakdownPeriod';
import { CostBreakdownWithPeriod } from 'src/app/model/costBreakdownWithPeriod';

import { TranslatePipe } from '@ngx-translate/core';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-settings-cost-breakdown-table',
    templateUrl: './settings-cost-breakdown-table.component.html',
    styleUrls: ['./settings-cost-breakdown-table.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, MatTableModule, MatSortModule, MatButtonModule]
})
export class SettingsCostBreakdownTableComponent {
  displayedColumns = ['title', 'currency', 'vat', 'entries', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  @Input({ required: true }) costBreakdowns!: CostBreakdown[];

  @Output('selectCostBreakdown') selectAction: EventEmitter<CostBreakdown> = new EventEmitter();
  @Output('deleteCostBreakdown') deleteAction: EventEmitter<CostBreakdown> = new EventEmitter();

  constructor(private log: NGXLogger) {
  }

  ngOnInit() {
    this.sort.sort(<MatSortable>({ id: 'title', start: 'asc' }));
    this.sort.disableClear = true;

    this.refresh();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['costBreakdowns']) {
      this.costBreakdowns = changes['costBreakdowns'].currentValue;
      this.refresh();
    }
  }

  private refresh(): void {
    if (this.dataSource != null && this.costBreakdowns != null) {

      this.dataSource.data = this.costBreakdowns;
    }
  }

  selectClick(item: any) {
    if (item == null) {
      return;
    }
    this.log.debug("Select clicked", item);
    this.selectAction.emit(item);
  }

  deleteClick(item: any) {
    if (item == null) {
      return;
    }
    this.log.debug("Delete clicked", item);
    this.deleteAction.emit(item);
  }

  entriesSum(arr: CostBreakdownPeriod[]): number {
    let innerLength = 0;
    for (const item of arr) {
      innerLength += item.entries.length;
    }
    return innerLength;
  }

}
