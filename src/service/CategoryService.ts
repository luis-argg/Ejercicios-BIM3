import { CategoryRepository } from "../data/CategoryRepositor.js";
import { Category } from "../model/Category.js";

export class CategoryService{

    private repository = new CategoryRepository;

    //List
    async list(): Promise<Category[]> {
        return await this.repository.getCategories();
    }

    //Crearr
    async save(category: Category): Promise<void> {
        try {
            const categories = await this.repository.getCategories();
            const exists = categories.some(cat => cat.id === category.id);
            if (exists) {
                console.log("Already exists a category with the ID: " + category.id);
                return;
            }
            categories.push(category)

            await this.repository.saveCategories(categories)
            console.log("Category created successfully")
        } catch (error) {
            console.log("ERROR " + error)
        }
    }

    //actualizar
    async update(category: Category): Promise<void> {
        try {
            const categories = await this.repository.getCategories();
            const index = categories.findIndex(cat => cat.id === category.id);
            if (index === -1) {
                console.log("Category not found");
                return;
            }
            categories[index] = category;
            await this.repository.saveCategories(categories);
            console.log("Category updated")
        } catch (error) {
            console.log("Could not update category");
            console.log("ERROR"+ error)
        }
    }

    //Borrar
    async delete(id: number): Promise<void> {
        try {
            const categories = await this.repository.getCategories();
            const newCategories = categories.filter(cat => cat.id !== id);

            if (newCategories.length === categories.length) {
                console.log("Category not found");
                return;
            }
            await this.repository.saveCategories(newCategories);
            console.log("Category deleted")
        } catch (error) {
            console.log("Could not delete category")
            console.log("ERROR" + error)
        }
    }
}