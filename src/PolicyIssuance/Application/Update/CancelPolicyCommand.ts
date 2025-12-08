
export class CancelPolicyCommand {
    constructor(public readonly id: string, public readonly cancelDate: Date) {}
}