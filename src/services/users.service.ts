import { getAll,getById } from "../repositories/user.repository.js";
import { notFound } from "../utils/api-error.js";

export async function findAllUser(){
    const users =await getAll();
    return users;
}

export async function findUserById(id:string){
    const user=await getById(id)
    if(!user){
        throw notFound("User doesnt not exist!")
    }
    return user
}
