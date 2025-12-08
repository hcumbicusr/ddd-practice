import { CreatePolicyCommand } from "./PolicyIssuance/Application/Create/CreatePolicyCommand";
import { CreatePolicyCommandHandler } from "./PolicyIssuance/Application/Create/CreatePolicyCommandHandler";
import { CancelPolicyCommand } from "./PolicyIssuance/Application/Update/CancelPolicyCommand";
import { CancelPolicyCommandHandler } from "./PolicyIssuance/Application/Update/CancelPolicyCommandHandler";
import { InMemoryRepositoryImpl } from "./PolicyIssuance/Infrastructure/InMemoryRepositoryImpl";

async function main() {
    console.log("*** Start main ***");
    // const command = new CreatePolicyCommand('0001', 1500, 'PEN', new Date(), new Date(2030,12,5), 'Henry Cumbicus', 'hcumbicusr@gmail.com', 'VIGENTE');
    // const commandHandler = new CreatePolicyCommandHandler(new InMemoryRepositoryImpl());
    // commandHandler.dispatch(command);

    // Cancelar
    const cancelCommand = new CancelPolicyCommand('0001', new Date(2025,12,8));
    const calcelCommandHandler = new CancelPolicyCommandHandler(new InMemoryRepositoryImpl());
    calcelCommandHandler.dispatch(cancelCommand);

    console.log("*** End main ***");
}
main();