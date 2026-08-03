import { IncomingMessage, ServerResponse } from "http";
import { ProductService } from "../service/ProductService.js";

export async function routes(req:IncomingMessage, res:ServerResponse){

    const service = new ProductService();

    res.setHeader("Content-Type", "application/json");
    
    const url = req.url ?? ""
    const metod = req.method ?? ""

    //GET
    try {
        if(metod === "GET" && url === "/products"){
            const products = await service.listProducts();

            res.writeHead(200);

            res.end(JSON.stringify(products));
        }
        
    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({
            mensaje:(error as Error).message
        }));
    }

    //CREATE
    if (metod === "POST" && url === "/products/create") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", async () => {
            try {
                
                const product = JSON.parse(body);

                await service.saveProducts(product);

                res.writeHead(201);

                res.end(JSON.stringify({
                    mensaje: "Product added successfully."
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
    if(metod === "PUT" && url === "/products/update"){
        let body = ""

        req.on("data" , chunk =>{
            body += chunk
        });

        req.on("end", async () =>{
            try {
                const product = JSON.parse(body)
                await service.updateProducts(product)

                res.writeHead(200)

                res.end(JSON.stringify({
                    mensaje : "Product updated succesfully"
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
    if(metod === "DELETE" && url.startsWith("/products/delete/")){
        try {
            const id = Number(url.split("/").pop());

            await service.deleteProducts(id);

            res.writeHead(200);

            res.end(JSON.stringify({
                mensaje: "Product deleted successfully."
            }));

        } catch (error) {
            res.writeHead(500);

            res.end(JSON.stringify({
                mensaje: (error as Error).message
            }));
        }
    }
}
