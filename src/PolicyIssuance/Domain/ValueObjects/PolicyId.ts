export class PolicyId {
    readonly value: string;

    constructor(value: string) {
        this.validValue(value);
        this.value = value;
    }
    
    private validValue(value: string): void {
        if (value.trim() === "") {
            throw new Error(`El valor no puede estar vacío`);
        }
        if (value === undefined || value === null) {
            throw new Error(`No valor no ha sido definido`);
        }
    }
}