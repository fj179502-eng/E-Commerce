import express from "express";
const router=express.Router();
import { addOrderItem,getAllOrderItem,getOrderItem,updateOrderItem,deleteOrderItem } from "../controller/orderItemController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/rolesMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addOrderItem);
router.get("/",verifyToken,allowRoles("admin"),getAllOrderItem);
router.get("/:id",verifyToken,allowRoles("admin"),getOrderItem);
router.put("/:id",verifyToken,allowRoles("admin"),updateOrderItem);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteOrderItem);

export default router;