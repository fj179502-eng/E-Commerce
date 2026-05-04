import express from "express";
const router=express.Router();
import { addReview,getAllReview,getReview,updateReview,deleteReview } from "../controller/reviewController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/rolesMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addReview);
router.get("/",verifyToken,allowRoles("admin"),getAllReview);
router.get("/:id",verifyToken,allowRoles("admin"),getReview);
router.put("/:id",verifyToken,allowRoles("admin"),updateReview);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteReview);

export default router;