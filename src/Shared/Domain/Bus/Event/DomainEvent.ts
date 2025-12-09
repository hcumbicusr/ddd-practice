import {v4 as uuid} from 'uuid';

export abstract class DomainEvent {
    readonly aggregateId: string;
    readonly eventId: string;
    readonly ocurredOn: Date;
    readonly eventName: string;

    constructor(eventName: string, aggregateId: string, eventId?: string, ocurredOn?: Date) {
        this.aggregateId = aggregateId;
        this.eventId = eventId || uuid();
        this.ocurredOn = ocurredOn || new Date();
        this.eventName = eventName;
    }

    abstract toPrimitives(): object;
}