import { Component, OnInit, ViewChild, Input, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { MatSort, MatSortable } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { ObisTranslateService } from '../../../services/obis-translate.service';
import { GaugeValueGroup } from '../../../model/gaugeValueGroup';

import { TranslatePipe } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { DecimalPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';

@Component({
    selector: 'app-gauges-table',
    templateUrl: './gauges-table.component.html',
    styleUrls: ['./gauges-table.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, DatePipe, DecimalPipe, MatTableModule, MatSortModule]
})
export class GaugesTableComponent implements OnInit, OnChanges {
  displayedColumns = ['serie', 'timestamp', 'gaugeValue', 'unit', 'deviceId'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  @Input({ required: true }) gaugeValueGroup!: GaugeValueGroup;

  constructor(private log: NGXLogger, private obisService: ObisTranslateService) {
  }

  ngOnInit() {
    this.sort.sort(<MatSortable>({id: 'serie', start: 'asc'}) );
    this.sort.disableClear = true;

    this.refresh();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['gaugeValueGroup']) {
      this.gaugeValueGroup = changes['gaugeValueGroup'].currentValue;
      this.refresh();
    }
  }

  private refresh(): void {
    if (this.dataSource != null && this.gaugeValueGroup != null) {
      this.dataSource.data = this.obisService.AddSerieProperty(this.gaugeValueGroup.registers);
    }
  }
}
