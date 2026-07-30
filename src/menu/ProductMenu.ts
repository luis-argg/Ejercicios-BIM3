import { rl } from "../utils/ReadLine.js";
import { ProductService } from "../service/ProductService.js";

const service = new ProductService();

export async function productMenu() {
    let option = 0;

    while (true) {
        console.log("\n| PRODUCT MENU |");
        console.log("1. Create product");
        console.log("2. List products");
        console.log("3. Update product");
        console.log("4. Delete product");
        console.log("5. Back to the first menu");

        option = Number(await rl.question("\nPick an option: "));

        if (option === 5) break;

        switch (option) {
            case 1: {
                const id = Number(await rl.question("ID: "));
                const name = await rl.question("Name: ");
                if (!name.trim()){
                    console.log("Name cannot be empty");
                break; }

                const stock = Number(await rl.question("Stock: "));
                if (stock < 0) {
                    console.log("Stock cannot be negative");
                break; }

                const price = Number(await rl.question("Price: "));
                if (price <= 0){
                    console.log("Price must be greater than 0"); 
                break; }

                await service.saveProducts({ id, name, stock, price });
                break;
            }

            case 2: 
                console.table(await service.listProducts());
                break;

            case 3: {
                const id = Number(await rl.question("ID of the product to update: "));
                const products = await service.listProducts();
                const exists = products.find(pro => pro.id === id);

                if (!exists) { console.log("Product not found"); break; }

                const name = await rl.question("Name (" + exists.name + "): ") || exists.name;
                const stock = Number(await rl.question("Stock (" + exists.stock + "): ") || exists.stock)
                const price = Number(await rl.question("Price (" + exists.price + "): ") || exists.price)

                await service.updateProducts({ id, name, stock, price });
                break;
            }

            case 4: {
                const id = Number(await rl.question("ID of the product to delete: "));
                await service.deleteProducts(id);
                break;
            }

            default:
                console.log("Invalid option");
        }
    }
}
