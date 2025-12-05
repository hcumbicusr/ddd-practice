import { ClientEmail } from "./ValueObject/ClientEmail";
import { StringValue } from "./ValueObject/StringValue";
// 2
export interface Client {
    name: StringValue;
    email: ClientEmail;
}