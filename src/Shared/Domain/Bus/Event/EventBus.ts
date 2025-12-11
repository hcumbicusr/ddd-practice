import { DomainEvent } from "./DomainEvent";

export interface EventBus {
    // Publicar lista de eventos que acaban de ocurrir
    publish(events: DomainEvent[]): Promise<void>;
}