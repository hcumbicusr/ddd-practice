import { DomainEvent } from "./DomainEvent";

export interface DomainEventSubscriber <T extends DomainEvent> {
    // Devuelve los nombres de los eventos que este subscriptor sabe
    // Ejemplo: return [PolicyCanceler.EVENT_NAME, PolicyCreated.EVENT-NAME]
    subscribedTo(): Array<string>;

    // La lógica se ejecuta cuando el evento ocurre
    on (domainEvent: T): Promise<void>;
}