import { rl } from "../utils/ReadLine.js";
import { userMenu } from "./UserMenu.js";
import { productMenu } from "./ProductMenu.js";
import { categoryMenu } from "./CategoryMenu.js";

export async function menuPrincipal() {
    let option = 0;

    while (true) {
        console.log("\n| FIRST MENU |");
        console.log("1. Users");
        console.log("2. Products");
        console.log("3. Categories");
        console.log("4. Exit");

        option = Number(await rl.question("\nSelect an entity: "));

        if (option === 4){
            console.log("GoodBye pee")
            rl.close();
            break;
        }
        switch (option) {
            case 1:
                await userMenu();
                break;
            case 2:
                await productMenu();
                break;
            case 3:
                await categoryMenu();
                break;
            default:
                console.log("Invalid option");
        }
    }
}
