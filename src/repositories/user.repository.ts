import {prisma} from '../config/database.js'

export async function  getAll(){

    const user =await prisma.user.findMany()
   
   
    return user;
}


export async function getById(id: string) {
    const user = await prisma.user.findUnique({
        where: {
            id: Number(id)
        }
    });

    return user;
}