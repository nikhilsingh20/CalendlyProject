import { Request,Response } from "express";
import { findAllUser } from "../services/users.service.js";

export async function findAllUsers (_req:Request,res:Response){
    const response =await findAllUser();
    res.json(response)
}