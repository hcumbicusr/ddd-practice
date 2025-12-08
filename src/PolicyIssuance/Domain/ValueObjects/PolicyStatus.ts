import { StringValue } from "./StringValue";

export class PolicyStatus {
    readonly value: string;

    constructor(value: string) {
        this.isValidPolicyStatus(value);
        this.value = value;
    }

    private isValidPolicyStatus(value: string) {
        if (!['VIGENTE', 'NO VIGENTE', 'CANCELADA'].includes(value)) {
            throw new Error(`El estado de la póliza <${value}> no es válido`);
        }
    }
}