import { IncomingMessage, ServerResponse } from "http";
import { CategoryService } from "../service/CategoryService.js";

export async function routes(req:IncomingMessage, res:ServerResponse) {
   
    const service = new CategoryService();

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? ""
    const metod = req.method ?? ""

    //GET
    try {
        if(metod === "GET" && url === "/categories"){
            const categories = await service.list();

            res.writeHead(200);

            res.end(JSON.stringify(categories));
        }
        
    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({
            mensaje:(error as Error).message
        }));
    }

    //CREATE
    if (metod === "POST" && url === "/categories/create") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", async () => {
            try {
                
                const category = JSON.parse(body);

                await service.save(category);

                res.writeHead(201);

                res.end(JSON.stringify({
                    mensaje: "Category added successfully."
                }));

            } catch (error) {
                
                res.writeHead(400);

                res.end(JSON.stringify({
                    mensaje: (error as Error).message
                }));
            }
        })
    }

    //UPDATE
    if(metod === "PUT" && url === "/categories/update"){
        let body = ""

        req.on("data" , chunk =>{
            body += chunk
        });

        req.on("end", async () =>{
            try {
                const category = JSON.parse(body)
                await service.update(category)

                res.writeHead(200)

                res.end(JSON.stringify({
                    mensaje : "Category updated succesfully"
                }))
            } catch (error) {
                res.writeHead(400);

                res.end(JSON.stringify({
                    mensaje: (error as Error).message
                }))
            }

        })
    }

    //DELETE
    if(metod === "DELETE" && url.startsWith("/categories/delete/")){
        try {
            const id = Number(url.split("/").pop());

            await service.delete(id);

            res.writeHead(200);

            res.end(JSON.stringify({
                mensaje: "Category deleted successfully."
            }));

        } catch (error) {
            res.writeHead(500);

            res.end(JSON.stringify({
                mensaje: (error as Error).message
            }));
        }
    }
}
