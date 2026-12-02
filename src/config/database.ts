import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { DATABASE_URL } from "./env.js";
const adapter= new PrismaPg({
    connectionString:DATABASE_URL
});
export const prisma=new PrismaClient({adapter});
export async function connectDatabse(){
    try {
        await  prisma.$connect();
        console.log("DATABASE connect Successfully");

    }catch(error){
        console.log("DATABSE failed to connect", error)
        process.exit(1);


    }
}