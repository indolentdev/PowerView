import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { Router, ActivatedRoute } from "@angular/router";
import { NGXLogger } from 'ngx-logger';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { GaugesService } from '../../../services/gauges.service';
import { GaugeValueGroupSet } from '../../../model/gaugeValueGroupSet';

import { Moment } from 'moment'
import moment from 'moment';

import { GaugesTableComponent } from '../gauges-table/gauges-table.component';
import { TranslatePipe } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
const dateParam = "date";

@Component({
    selector: 'app-gauges-bydate',
    templateUrl: './gauges-bydate.component.html',
    styleUrls: ['./gauges-bydate.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [TranslatePipe, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, GaugesTableComponent]
})
export class GaugesBydateComponent implements OnInit {
  minDate = moment("2010-01-01T00:00:00Z");
  maxDate = moment().subtract(1, 'days');
  fcDate = new UntypedFormControl(null);

  gaugeValueGroupSet?: GaugeValueGroupSet;

  constructor(private log: NGXLogger, private router: Router, private route: ActivatedRoute, private gaugesService: GaugesService) {
  }

  ngOnInit() {
    this.route.queryParamMap.subscribe(queryParams => {
      const dateString = queryParams.get(dateParam);
      var parsedDate = moment(dateString);
      if (parsedDate.isValid() && !parsedDate.isSame(this.fcDate.value))
      {
        this.fcDate.setValue(parsedDate);
      }

      if (this.fcDate.value != null) {
        this.getGuageValues(this.fcDate.value);
      }
    });
  }

  dateChangeEvent(event: MatDatepickerInputEvent<Moment>) {
    if (event == null) return;
    if (event.value == null) return;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { date: event.value.toISOString() },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }

  getGuageValues(timestamp: Moment): void {
    this.gaugesService.getCustomGaugeValues(timestamp).subscribe(x => { 
      this.gaugeValueGroupSet = x; 
    });
  }

}
