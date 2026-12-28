import { Component, OnInit, ViewChild, Inject, Input, OnChanges, SimpleChanges, LOCALE_ID, ChangeDetectionStrategy } from '@angular/core';
import { formatDate } from '@angular/common';
import { MatSort, MatSortable } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { TranslateService } from '@ngx-translate/core';
import { NGXLogger } from 'ngx-logger';
import { EventSet } from '../../../model/eventSet';
import { EventAmplificationLeak } from '../../../model/eventAmplificationLeak';

import { TranslatePipe } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';

@Component({
    selector: 'app-events-table',
    templateUrl: './events-table.component.html',
    styleUrls: ['./events-table.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, DatePipe, MatTableModule, MatSortModule]
})
export class EventsTableComponent implements OnInit, OnChanges {
  displayedColumns = ['detectTimestamp', 'label', 'event', 'state', 'details' ];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  @Input({ required: true }) eventSet!: EventSet;

  constructor(private log: NGXLogger, @Inject(LOCALE_ID) private locale: string, private translateService: TranslateService) {
  }

  ngOnInit() {
    this.sort.sort(<MatSortable>({id: 'detectTimestamp', start: 'desc'}) );
    this.sort.disableClear = true;

    this.refresh();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['eventSet']) {
      this.eventSet = changes['eventSet'].currentValue;
      this.refresh();
    }
  }

  private refresh(): void {
    if (this.dataSource != null && this.eventSet != null) {
      let rows: any[] = [];
      for (let item of this.eventSet.items) {
        let row:any = item;

        row.details = "-";
        var leakAmplification = item.amplification as EventAmplificationLeak;
        if (leakAmplification != undefined && leakAmplification != null)
        {
          var leakParams = {
           newline: "\n",
           startTimestamp: formatDate(leakAmplification.startTimestamp, 'medium', this.locale),
           endTimestamp: formatDate(leakAmplification.endTimestamp, 'medium', this.locale),
           value: leakAmplification.value,
           unit: leakAmplification.unit
          };
          this.translateService.get('events.details_' + item.type.toLowerCase(), leakParams).subscribe(x => {
            row.details = x;
          });
        }
        rows.push(row);
      }

      this.dataSource.data = rows;
    }
  }

}
