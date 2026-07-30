import { rl } from "../utils/ReadLine.js";
import { CategoryService } from "../service/CategoryService.js";

const service = new CategoryService();

export async function categoryMenu() {
    let option = 0;

    while (true) {
        console.log("\n| CATEGORY MENU |");
        console.log("1. Create category");
        console.log("2. List categories");
        console.log("3. Update category");
        console.log("4. Delete category");
        console.log("5. Back to the firstt menu");

        option = Number(await rl.question("\nPick an option: "));

        if (option === 5) 
            break;

        switch (option) {
            case 1: {
                const id = Number(await rl.question("ID: "));
                const name = await rl.question("Name: ");
                if (!name.trim()) {
                    console.log("Name cannot be empty");
                break; }

                await service.save({ id, name });
                break;
            }

            case 2:
                console.table(await service.list());
                break;

            case 3: {
                const id = Number(await rl.question("ID of the category to update: "));
                const categories = await service.list();
                const exists =categories.find(cat => cat.id === id);

                if (!exists){
                    console.log("Category not found");
                break; }

                const name = await rl.question("Name (" + exists.name + "): ") || exists.name

                await service.update({ id, name });
                break;
            }

            case 4: {
                const id = Number(await rl.question("ID of the category to delete: "));
                await service.delete(id);
                break;
            }

            default:
                console.log("Invalid option");
        }
    }
}
