import { Policy } from "../Policy";
import { PolicyId } from "../ValueObjects/PolicyId";

export interface PolicyRepository {
    save(policy: Policy): Promise<void>;
    find(id: PolicyId): Promise<Policy | null>;
}