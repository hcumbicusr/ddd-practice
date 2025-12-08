export class StringValue {
    readonly value: string;

    constructor(value: string) {
        this.isValidValue(value);
        this.value = value;
    }

    private isValidValue(value: string): void {
        if (value.trim() === "") {
            throw new Error(`El valor no puede estar vacío`);
        }
        if (value === undefined || value === null) {
            throw new Error(`No valor no ha sido definido`);
        }
    }
}