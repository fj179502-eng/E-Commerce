import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoute from "./route/authRoute.js";
import productRoute from "./route/productRoute.js";
import orderRoute from "./route/orderRoute.js";
import orderItemRoute  from "./route/orderItemRoute.js";
import cartRoute from "./route/cartRoute.js";
import addressRoute from "./route/addressRouter.js";
import reviewRoute from "./route/reviewRoute.js"
import dashboardRoute from "./route/dashboardRoute.js"


dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.use("/api", authRoute);
app.use("/api/product", productRoute);
app.use("/api/order",orderRoute);
app.use("/api/item",orderItemRoute);
app.use("/api/cart",cartRoute);
app.use("/api/address",addressRoute);
app.use("/api/review",reviewRoute);
app.use("/api/dashboard",dashboardRoute);

// static uploads
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});