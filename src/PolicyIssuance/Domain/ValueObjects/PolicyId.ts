import { Uuid } from "../../../Shared/Domain/ValueObject/Uuid";

export class PolicyId  extends Uuid{
    constructor(value: string) {
        super(value);
    }
    
}