import express from "express";
const router=express.Router();
import { addAddress,getAddress,getAllAddress,updateAddress,deleteAddress } from "../controller/addressController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";
router.post("/",verifyToken,allowRoles("admin"),addAddress);
router.get("/",verifyToken,allowRoles("admin"),getAllAddress);
router.get("/:id",verifyToken,allowRoles("admin"),getAddress);
router.put("/:id",verifyToken,allowRoles("admin"),updateAddress);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteAddress);

export default router;
