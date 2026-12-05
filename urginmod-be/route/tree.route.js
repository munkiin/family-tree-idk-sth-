import express from "express";
import { userMiddleware } from "../middleware/user-middleware.js";
import { createTree, joinTree, getMyTree } from "../controller/tree.controller.js";

const router = express.Router();

router.post("/create", userMiddleware, createTree);
router.post("/join", userMiddleware, joinTree);
router.get("/my", userMiddleware, getMyTree);

export default router;