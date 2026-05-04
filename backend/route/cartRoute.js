import express from "express";
const router = express.Router();
import { addCart, getAllCart, getCart, updateCart, deleteCart } from "../controller/cartController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addCart);
router.get("/", verifyToken, allowRoles("admin"), getAllCart);
router.get("/:id", verifyToken, allowRoles("admin"), getCart);
router.put("/:id", verifyToken, allowRoles("admin"), updateCart);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteCart);

export default router;
