import { Client } from "./Client";
import { PolicyId } from "./ValueObjects/PolicyId";
import { PolicyPremium } from "./ValueObjects/PolicyPremium";
import { PolicyStatus } from "./ValueObjects/PolicyStatus";

// 1
export class Policy {

    private constructor(
        private readonly _id: PolicyId, 
        private readonly _price: PolicyPremium, 
        private readonly _client: Client, 
        private _startDate: Date, 
        private _endDate: Date, 
        private _status: PolicyStatus
    ) {}

    public static create(id: string, amount: number, currency: string, client: Client, startDate: Date, endDate: Date, status: string) {
        const policyId = new PolicyId(id);
        const premium = new PolicyPremium(amount, currency);
        const policyStatus = new PolicyStatus(status);

        if (startDate > endDate) {
            throw new Error(`La fecha de inicio <${startDate}> debe ser menor que la fecha final <${endDate}>`);
        }

        return new Policy(policyId, premium, client, startDate, endDate, policyStatus);
    }

    public cancel(): void {
        if (this._status.value == 'CANCELADA') {
            throw new Error(`La póliza ya está cancelada`);
        }

        this._status = new PolicyStatus('CANCELADA');
        this._endDate = new Date(2025, 12, 8);

    }

    public getId(): string {
        return this._id.value;
    }

    public getPrice(): number {
        return this._price.amount;
    }

    public getStatus(): string {
        return this._status.value;
    }

    public getEndDate(): Date {
        return this._endDate;
    }

    public toPrimitives(): any {
        return {
            id: this._id.value,
            amount: this._price.amount,
            currency: this._price.currency,
            startDate: this._startDate,
            endDate: this._endDate,
            client: this._client,
            status: this._status
        }
    }
}