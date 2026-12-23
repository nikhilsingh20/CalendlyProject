import { Request,Response } from "express";
import { findAllUser,findUserById } from "../services/users.service.js";

export async function findAllUsers (_req:Request,res:Response){
    const response =await findAllUser();
    res.json(response)
}

export async function findUser(req:Request,res:Response){


     const id = String(req.params.id);
    const response=await findUserById(id)
     res.json(response)


}