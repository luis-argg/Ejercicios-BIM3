import { IncomingMessage, ServerResponse } from "http";
import { url } from "inspector";    
import { UserService } from "../service/UserService.js";


export async function routes(req:IncomingMessage, res:ServerResponse){

    const service = new UserService();

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? ""
    const metod = req.url ?? ""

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

}