import { Client } from "../Domain/Client";
import { PolicyRepository } from "../Domain/Contracts/PolicyRepository";
import { Policy } from "../Domain/Policy";
import { ClientEmail } from "../Domain/ValueObjects/ClientEmail";
import { PolicyId } from "../Domain/ValueObjects/PolicyId";
import { StringValue } from "../Domain/ValueObjects/StringValue";

export class InMemoryRepositoryImpl implements PolicyRepository {
    save(policy: Policy): Promise<void> {
        return new Promise((resolve, reject) => {
            console.log(`Póliza con id <${policy.getId()}> guardada correctamente`);
            setTimeout(() => {
                resolve();
            }, 100);
        });
    }
    find(id: PolicyId): Promise<Policy | null> {
        return new Promise((resolve, reject) => {
            const client:Client = {name: new StringValue('Henry C'), email: new ClientEmail('hc@gmail.com')};
            const policyData = Policy.create('cda88888-5c43-4bd4-b018-6d905e23721d', 2000, 'PEN', client, new Date(2024,10,12), new Date(2030, 10, 12), 'VIGENTE');
            console.log(`Póliza encontrada id <${id.value}>`);
            setTimeout(() => {
                resolve(policyData);
            }, 1000);
        })
    }
}