export class ClientEmail {
    readonly value: string;

    constructor (value: string) {
        this.isValidEmail(value);
        this.value = value.trim();
    }

    private isValidEmail(value: string) {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!pattern.test(value.trim())) {
            throw new Error(`El email <${value}> no es válido`);
        }
    }
}