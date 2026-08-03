import { IncomingMessage, ServerResponse } from "http";
import { url } from "inspector";    
import { UserService } from "../service/UserService.js";


export async function routes(req:IncomingMessage, res:ServerResponse){

    const service = new UserService();

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? ""
    const metod = req.method ?? ""

    //GET
    try {

        if(metod === "GET" && url === "/users"){
            const users = await service.list();

            res.writeHead(200);

            res.end(JSON.stringify(users));
        }
        
    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({
            mensaje:(error as Error).message
        }));
    }

    //CREATE

    if (metod === "POST" && url === "/users/create") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {
                    
                    const user = JSON.parse(body);

                    await service.save(user);

                    res.writeHead(201);

                    res.end(JSON.stringify({
                        mensaje: "User added successfully."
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
    
    if(metod === "PUT" && url === "/users/update"){
        let body = ""

        req.on("data" , chunk =>{
            body += chunk
        });

        req.on("end", async () =>{
            try {
                const user = JSON.parse(body)
                await service.save(user)

                res.writeHead(200)

                res.end(JSON.stringify({
                    mensaje : "User updated succesfully"
                }))
            } catch (error) {
                res.writeHead(200);

                res.end(JSON.stringify({
                    mensaje: (error as Error).message
                }))
            }

        })

    }


    //DELETE
    if(metod === "DELETE" && url.startsWith("/users/delete/")){
        try {
            const id = Number(url.split("/").pop());

            await service.delete(id);

            res.writeHead(200);

            res.end(JSON.stringify({
                mensaje: "User deleted successfully."
            }));

        } catch (error) {
            res.writeHead(500);

            res.end(JSON.stringify({
                mensaje: (error as Error).message
            }));
        }
    }
}