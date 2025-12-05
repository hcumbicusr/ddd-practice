export class PeriodInssuance {
    readonly startDate: Date;
    readonly endDate: Date;

    constructor(startDate: Date, endDate: Date) {
        this.isValidPeriodInssuance(startDate, endDate);
        this.startDate = startDate;
        this.endDate = endDate;
    }

    private isValidPeriodInssuance(startDate: Date, endDate: Date) {
        if (startDate > endDate) {
            throw new Error(`La fecha de inicio <${startDate}> debe ser menor que la fecha final <${endDate}>`);
        }
    }
}