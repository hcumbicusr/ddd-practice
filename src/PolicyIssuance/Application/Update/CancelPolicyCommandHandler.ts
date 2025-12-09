import { PolicyRepository } from "../../Domain/Contracts/PolicyRepository";
import { PolicyId } from "../../Domain/ValueObjects/PolicyId";
import { CancelPolicyCommand } from "./CancelPolicyCommand";

export class CancelPolicyCommandHandler {
    constructor(private _repository:PolicyRepository) {}

    public async dispatch(command:CancelPolicyCommand):Promise<void> {
        // 1. obtener: reconstrucción a partir de bd
        const policyId = new PolicyId(command.id);
        const policy = await this._repository.find(policyId);
        if (!policy) {
            throw new Error(`Póliza con id <${command.id}> no encontrada`);
        }
        console.log(`Policy: `, JSON.stringify(policy.toPrimitives()));
        // 2. actuar (modificación de eestado)
        policy.cancel();

        // Verificar pull de eventos
        const arr = policy.pullDomainEvents();
        console.log("Eventos de dominio 1: ", arr);
        // const arr2 = policy.pullDomainEvents();
        // console.log("Eventos de dominio 2: ", arr2);

        // 3. Persistir (guardar)
        await this._repository.save(policy);

        console.log(`Póliza con id <${command.id}> cancelada correctamente. status: <${policy.getStatus()}>, endDate: <${policy.getEndDate()}>`);

    }
}