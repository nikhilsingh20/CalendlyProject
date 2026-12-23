import { findAllUsers,findUser } from "../controllers/users.controller.js";
import { Router } from "express";

export const  userRouter=Router();

userRouter.get('/',findAllUsers)
userRouter.get('/:id',findUser)