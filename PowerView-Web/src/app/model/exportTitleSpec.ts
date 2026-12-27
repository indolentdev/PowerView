import { Moment } from 'moment'

export class ExportTitleSpec {
    title!: string;
    from!: Moment;
    to!: Moment;
    decimalSeparator!: string;
}
