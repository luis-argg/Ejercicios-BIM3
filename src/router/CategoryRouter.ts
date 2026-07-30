import { IncomingMessage, ServerResponse } from "http";
import { url } from "inspector";    
import { CategoryService } from "../service/CategoryService.js";

export async function routes(req:IncomingMessage, res:ServerResponse) {
   
    const service = new CategoryService();

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? ""
    const metod = req.method ?? ""
}