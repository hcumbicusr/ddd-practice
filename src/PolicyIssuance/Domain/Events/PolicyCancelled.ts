import { DomainEvent } from "../../../Shared/Domain/Bus/Event/DomainEvent";

export class PolicyCancelled extends DomainEvent {
    static readonly EVENT_NAME = "policy.cancelled";

    constructor(aggregateId: string, public readonly cancelDate: Date) {
        super(PolicyCancelled.EVENT_NAME, aggregateId);
    }

    toPrimitives(): object {
        return {
            policyId: this.aggregateId,
            cancelDate: this.cancelDate.toISOString(),
        };
    }
}