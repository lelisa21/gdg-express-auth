import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_PUBLIC_KEY } from "../config/env.js";
import User from "../models/user.model.js";


export const protect = async (req, res, next) => {
   let token = req.cookies.access_token;
   if(!token) return res.status(401).json({mssg:"Token not found!"})
    try {
        
    } catch (error) {
       next(error) 
    }
}
