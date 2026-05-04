import express from "express";
const router = express.Router();
import { addProduct, getAllProduct, getProduct, updateProduct, deleteProduct } from "../controller/productController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";
import upload from "../middleware/upload.js";

router.post("/", verifyToken, allowRoles('admin'), upload.single("image"), addProduct);
router.get("/", getAllProduct);
router.get("/:id", getProduct);
router.put("/:id", verifyToken, allowRoles("admin"), upload.single("image"), updateProduct);
router.delete("/:id", verifyToken, allowRoles('admin'), deleteProduct);

export default router;