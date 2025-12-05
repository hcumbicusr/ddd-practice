export class PolicyPremium {
    readonly amount: number;
    readonly currency: string;

    constructor(amount: number, currency: string) {
        this.isValidAmount(amount);
        this.isValidCurrency(currency);
        this.amount = amount;
        this.currency = currency;
    }

    private isValidAmount(amount: number) {
        if (amount < 0) {
            throw new Error(`El monto debe ser mayor a cero.`);
        }
    }

    private isValidCurrency(value: string) {
        if (value.trim() === "") {
            throw new Error(`El valor no puede estar vacío`);
        }
        if (value === undefined || value === null) {
            throw new Error(`No valor no ha sido definido`);
        }
    }

}