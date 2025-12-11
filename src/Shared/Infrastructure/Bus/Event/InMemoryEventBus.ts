import { EventBus } from "../../../Domain/Bus/Event/EventBus";
import { DomainEvent } from "../../../Domain/Bus/Event/DomainEvent";
import { DomainEventSubscriber } from "../../../Domain/Bus/Event/DomainEventSubscriber";
import { eventNames } from "process";

export class InMemoryBus implements EventBus {
    // Un mapa donde la clave es el nombre del evento y el valor es el array de suscriptores interesados
    private subscribers: Map<string, Array<DomainEventSubscriber<DomainEvent>>> = new Map();

    constructor(subscribers: Array<DomainEventSubscriber<DomainEvent>>) {
        this.registerSubscribers(subscribers);
    }

    // Registrar quién escucha qué
    private registerSubscribers(subscribers: Array<DomainEventSubscriber<DomainEvent>>): void {
        subscribers.forEach(subscriber => {
            subscriber.subscribedTo().forEach(eventName => {
                this.subscribe(eventName, subscriber);
            })
        })
    }

    private subscribe(eventName: string, subscriber: DomainEventSubscriber<DomainEvent>): void {
        const currentSubscribers = this.subscribers.get(eventName) || [];
        currentSubscribers.push(subscriber);
        this.subscribers.set(eventName, currentSubscribers);
    }

    async publish(events: DomainEvent[]): Promise<void> {
        const executions: any[] = [];
        events.map(event => {
            const subscribers = this.subscribers.get(event.eventName);
            if (subscribers) {
                subscribers.map(subscriber => {
                    executions.push(subscriber.on(event));
                })
            }
        });
        await Promise.all(executions);
    }
}