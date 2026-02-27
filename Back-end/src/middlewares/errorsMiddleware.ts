import  Boom  from "@hapi/boom";
import { Request, Response, NextFunction } from "express";

export const errorsMiddleware = (error: Error, req: Request, res: Response, next: NextFunction) => {

    const boomError = Boom.boomify(error)
    return res.status(boomError.output.statusCode).json(boomError.output.payload)

}