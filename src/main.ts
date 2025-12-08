import { CreatePolicyCommand } from "./PolicyInssuance/Application/Create/CreatePolicyCommand";
import { CreatePolicyCommandHandler } from "./PolicyInssuance/Application/Create/CreatePolicyCommandHandler";
import { Client } from "./PolicyInssuance/Domain/Client";
import { ClientEmail } from "./PolicyInssuance/Domain/ValueObjects/ClientEmail";
import { StringValue } from "./PolicyInssuance/Domain/ValueObjects/StringValue";
import { InMemoryRepositoryImpl } from "./PolicyInssuance/Infrastructure/InMemoryRepositoryImpl";

async function main() {
    console.log("*** Start main ***");
    const command = new CreatePolicyCommand('0001', 1500, 'PEN', new Date(), new Date(2030,12,5), 'Henry Cumbicus', 'hcumbicusr@gmail.com', 'VIGENTE');

    const commandHandler = new CreatePolicyCommandHandler(new InMemoryRepositoryImpl());
    commandHandler.dispatch(command);

    console.log("*** End main ***");
}
main();