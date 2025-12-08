import { Client } from "./Client";
import { PeriodInssuance } from "./ValueObjects/PeriodInssuance";
import { PolicyId } from "./ValueObjects/PolicyId";
import { PolicyPremium } from "./ValueObjects/PolicyPremium";
import { PolicyStatus } from "./ValueObjects/PolicyStatus";

// 1
export class Policy {

    private constructor(
        private readonly _id: PolicyId, 
        private readonly _price: PolicyPremium, 
        private readonly _client: Client, 
        private readonly _periodInssuance: PeriodInssuance, 
        private readonly _status: PolicyStatus
    ) {}

    public static create(id: string, amount: number, currency: string, client: Client, startDate: Date, endDate: Date, status: string) {
        const policyId = new PolicyId(id);
        const premium = new PolicyPremium(amount, currency);
        const period = new PeriodInssuance(startDate, endDate);
        const policyStatus = new PolicyStatus(status);

        return new Policy(policyId, premium, client, period, policyStatus);
    }

    public getId(): string {
        return this._id.value;
    }

    public getPrice(): number {
        return this._price.amount;
    }

    public toPrimitives(): any {
        return {
            id: this._id.value,
            amount: this._price.amount,
            currency: this._price.currency,
            startDate: this._periodInssuance.startDate,
            endDate: this._periodInssuance.endDate,
            client: this._client,
            status: this._status
        }
    }
}