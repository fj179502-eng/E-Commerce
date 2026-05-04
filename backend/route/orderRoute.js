import express from "express";
const router=express.Router();
import { addOrder,getOrder,getAllOrder,updateOrder,deleteOrder } from "../controller/orderController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/rolesMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addOrder);
router.get("/",verifyToken,allowRoles("admin"),getAllOrder);
router.get("/:id",verifyToken,allowRoles("admin"),getOrder);
router.put("/:id",verifyToken,allowRoles("admin"),updateOrder);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteOrder);

export default router;