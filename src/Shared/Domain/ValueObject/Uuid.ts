import {v4 as uuidv4, validate as uuidValidate} from "uuid";

export class Uuid {
    readonly value: string;

    constructor (value: string) {
        this.ensureValidUuid(value);
        this.value = value;
    }

    static random(): Uuid {
        return new Uuid(uuidv4());
    }

    toString(): string {
        return this.value;
    }

    private ensureValidUuid(id: string) {
        if (!uuidValidate(id)) {
            throw new Error(`<${this.constructor.name}> does not allow the value <${id}>`);
        }
    }
}