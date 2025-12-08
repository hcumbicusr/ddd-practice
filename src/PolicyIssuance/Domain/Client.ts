import { ClientEmail } from "./ValueObjects/ClientEmail";
import { StringValue } from "./ValueObjects/StringValue";
// 2
export interface Client {
    name: StringValue;
    email: ClientEmail;
}