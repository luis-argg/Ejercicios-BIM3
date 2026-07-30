import readLine from "readline/promises"
import { stdin as input , stdout as output} from "node:process"

export const rl = readLine.createInterface({input,output});

const allowedDomains = ["gmail.com", "outlook.com", "hotmail.com", "kinal.edu.gt"];

export function validateEmail(email: string): boolean {
    if (!email.includes("@") || !email.includes(".")) {
        console.log("Invalid email");
        return false;
    }
    if (!allowedDomains.some(dom=> email.endsWith("@" + dom))) {
        console.log("Domain not allowed, yo have to use: gmail.com, outlook.com, hotmail.com, or kinal.edu.gt");
        return false;
    }
    return true;
}