import { getAll } from "../repositories/user.repository.js";

export async function findAllUser(){
    const users =await getAll();
    return users;
}