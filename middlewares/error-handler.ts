import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error";
import { success } from "zod";

export function errorHandler(err: Error, res: Response, req: Request, next: NextFunction): void {

    if (err instanceof ApiError) {
        const body: Record<string, unknown> = {
            sucess: false,
            message: err.message


        }
        if (err.details) body.details = err.details

        res.status(err.statusCode).json(body)
        return
    }

    const body: Record<string, unknown> = {
        success: false,
        message: "Something went wrong"
    }
    res.status(500).json(body);

}