import { DomainEvent } from "./Bus/Event/DomainEvent";
export class AggregateRoot {
    private domainEvents: DomainEvent[] = [];

    // 1. Guarda el evento (Pull Domain Events)
    protected record(event: DomainEvent): void {
        this.domainEvents.push(event);
    }

    // 2. Extraer los eventos para publicarlos (y limpiar la lista)
    public pullDomainEvents(): DomainEvent[] {
        const domainEvents = this.domainEvents.slice();
        this.domainEvents = [];
        return domainEvents;
    }
}