import { createServer } from "node:http";
import { routes as userRoutes } from "../router/UserRouter.js";
import { routes as categoryRoutes } from "../router/CategoryRouter.js";
import { routes as productRoutes } from "../router/ProductRouter.js";

export const server = createServer(async(req, res) => {
    const url = req.url ?? ""

    if(url.startsWith("/users")){   

        await userRoutes(req,res)
        return;

    }

    if(url.startsWith("/categories")){

        await categoryRoutes(req,res)
        return;

    }

    if(url.startsWith("/products")){

        await productRoutes(req,res)
        return;

    }
})

server.listen(3000,()=>{
    console.log("----------------")
    console.log("Server started in brou: ")
    console.log("http://localhost:3000")
    console.log("----------------")
})
