import { rl, validateEmail } from "../utils/ReadLine.js";
import { UserService } from "../service/UserService.js";
import { Rol } from "../enum/Rol.js";
import { Estado } from "../enum/Estado.js";

const service = new UserService();

export async function userMenu() {
    let option = 0;

    while (true) {
        console.log("\n| USER MENU |");
        console.log("1. Sign up");
        console.log("2. Login");
        console.log("3. List users");
        console.log("4. Update user");
        console.log("5. Delete user");
        console.log("6. Back to main menu");

        option = Number(await rl.question("\nPick an option: "));

        if (option === 6) break;

        switch (option) {
            case 1: {
                const id = Number(await rl.question("ID: "));
                const name = await rl.question("Name: ");
                if (!name.trim()) {
                    console.log("Name cannot be empty");
                break; }

                const lastname = await rl.question("Lastname: ");
                if (!lastname.trim()) {
                    console.log("Lastname cannot be empty");
                break; }

                const age = Number(await rl.question("Age: "));
                if (age <= 0) {
                    console.log("Your age cannot be 0 or minor than 0"); 
                break; }

                const email = await rl.question("Email: ");
                if (!validateEmail(email)) break;

                const exists = await service.findByEmail(email);
                if (exists) { 
                    console.log("That email is already registered"); 
                break; }

                const password = await rl.question("Password (min 6 characters): ");
                if (password.length < 6) {
                    console.log("Password too short");
                break; }

                await service.save({
                    id, 
                    name, 
                    lastname, 
                    age, 
                    email, 
                    password,
                    rol: Rol.USER,
                    estado: "ACTIVE"
                });
                break;
            }

            case 2: {
                const email = await rl.question("Email: ");
                if (!validateEmail(email)) break;

                const password = await rl.question("Password: ");
                const user = await service.login(email, password);

                if (user) {
                    console.log("Welcome " + user.name + " " + user.lastname + " | Rol: " + user.rol);
                }
                break;
            }

            case 3:
                console.table(await service.list());
                break;

            case 4: {
                const id = Number(await rl.question("ID of the user to update: "))
                const users = await service.list();
                const exists = users.find(use => use.id === id)

                if (!exists) {
                    console.log("User not found")
                break; }

                const name = await rl.question("Name (" + exists.name + "): ") || exists.name
                const lastname = await rl.question("Lastname (" + exists.lastname + "): ") || exists.lastname
                const age = Number(await rl.question("Age (" + exists.age + "): ") || exists.age)
                const email = await rl.question("Email (" + exists.email + "): ") || exists.email

                if (email !== exists.email && !validateEmail(email)) 
                break;
                const password = await rl.question("Password (" + exists.password + "): ") || exists.password
                const rolText = (await rl.question("Rol (" + exists.rol + "): ")).toUpperCase() as Rol || exists.rol
                const estadoText = (await rl.question("Estado (" + exists.estado + "): ")).toUpperCase() as Estado || exists.estado

                await service.update({
                    id, 
                    name, 
                    lastname, 
                    age, 
                    email, 
                    password,
                    rol: rolText,
                    estado: estadoText
                });
                break;
            }

            case 5: {
                const id = Number(await rl.question("ID of the user to delete: "));
                await service.delete(id);
                break;
            }

            default:
                console.log("Invalid option");
        }
    }
}
