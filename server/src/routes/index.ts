import express from "express";
import { AppResponse } from "@/response/appResponse.js";
import authRoutes from "@/modules/auth/auth.routes.js";

const router = express.Router();

// Health check route
router.get("/health", (req, res) => {
    return AppResponse.success(res, { status: "OK", timestamp: new Date() }, "Server is healthy");
});

// Module routes
router.use("/auth", authRoutes);

// You can add more module routes here as you build them
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);

export default router;
