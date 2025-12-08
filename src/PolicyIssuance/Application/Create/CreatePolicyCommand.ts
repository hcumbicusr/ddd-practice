import { Client } from "../../Domain/Client";

export class CreatePolicyCommand {
    constructor(
        public readonly id: string,
        public readonly amount: number,
        public readonly currency: string,
        public readonly startDate: Date,
        public readonly endDate: Date,
        public readonly name: string,
        public readonly email: string,
        public readonly status: string
    ) {}
}