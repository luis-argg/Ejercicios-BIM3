import { IncomingMessage, ServerResponse } from "http";
import { url } from "inspector";    
import { ProductService } from "../service/ProductService.js";

async function routes(req:IncomingMessage, res:ServerResponse){

    const service = new ProductService();

    res.setHeader("Content-Type", "application/json");
    
    const url = req.url ?? ""
    const metod = req.method ?? ""

}