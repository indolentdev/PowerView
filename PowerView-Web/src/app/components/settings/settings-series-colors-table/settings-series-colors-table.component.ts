import { Component, OnInit, ViewChild, Input, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { MatSort, MatSortable } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { NGXLogger } from 'ngx-logger';
import { ObisTranslateService } from '../../../services/obis-translate.service';
import { SerieColorSet } from '../../../model/serieColorSet';

import { TranslatePipe } from '@ngx-translate/core';
import { ColorPickerDirective } from 'ngx-color-picker';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-settings-series-colors-table',
    templateUrl: './settings-series-colors-table.component.html',
    styleUrls: ['./settings-series-colors-table.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, ColorPickerDirective, MatTableModule, MatSortModule, MatButtonModule]
})
export class SettingsSeriesColorsTableComponent implements OnInit, OnChanges {
  displayedColumns = ['serie', 'color'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  @Input({ required: true }) serieColorSet!: SerieColorSet;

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
    if (changes['serieColorSet']) {
      this.serieColorSet = changes['serieColorSet'].currentValue;
      this.refresh();
    }
  }

  private refresh(): void {
    if (this.dataSource != null && this.serieColorSet != null) {
      this.dataSource.data = this.obisService.AddSerieProperty(this.serieColorSet.items);
    }
  }

}
