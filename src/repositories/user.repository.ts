import {prisma} from '../config/database.js'

export async function  getAll(){

    const user =await prisma.user.findMany()
   
   
    return user;
}