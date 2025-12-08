import { PolicyRepository } from "../Domain/Contracts/PolicyRepository";
import { Policy } from "../Domain/Policy";

export class InMemoryRepositoryImpl implements PolicyRepository {
    save(policy: Policy): Promise<void> {
        return new Promise((resolve, reject) => {
            console.log(`Póliza con id <${policy.getId()}> guardada correctamente`);
            setTimeout(() => {
                resolve();
            }, 100);
        });
    }
}