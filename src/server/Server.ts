import { createServer } from "node:http";
import { routes } from "../router/UserRouter.js";

export const server = createServer(async(req, res) => {
    const url = req.url ?? ""

    if(url.startsWith("/users")){   

        await routes(req,res)
        return;

    }
})

server.listen(3000,()=>{
    console.log("----------------")
    console.log("Server started in: ")
    console.log("http://localhost:3000")
    console.log("----------------")
})