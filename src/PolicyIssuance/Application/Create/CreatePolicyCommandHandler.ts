import { Client } from "../../Domain/Client";
import { PolicyRepository } from "../../Domain/Contracts/PolicyRepository";
import { Policy } from "../../Domain/Policy";
import { ClientEmail } from "../../Domain/ValueObjects/ClientEmail";
import { StringValue } from "../../Domain/ValueObjects/StringValue";
import { CreatePolicyCommand } from "./CreatePolicyCommand";

export class CreatePolicyCommandHandler {
    constructor(
        private _repository:PolicyRepository
    ) {}

    public async dispatch(command: CreatePolicyCommand): Promise<void> {
        try {
            const client:Client = {name: new StringValue(command.name), email: new ClientEmail(command.email)};
            const policy = Policy.create(command.id, command.amount, command.currency, client, command.startDate, command.endDate, command.status);
            await this._repository.save(policy);
            console.log(`Póliza creada con id <${policy.getId()}>`);
        } catch(error) {
            console.error(`Ocurrió un error`);
        }
    }
}