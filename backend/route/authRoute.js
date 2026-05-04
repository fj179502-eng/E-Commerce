import express from "express";
const router=express.Router();
import {register,login,getUser} from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

router.post("/register",register);
router.post("/login",login);
router.get("/user", verifyToken, getUser);

export default router;