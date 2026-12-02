import { findAllUsers } from "../controllers/users.controller.js";
import { Router } from "express";

export const  userRouter=Router();

userRouter.get('/',findAllUsers)