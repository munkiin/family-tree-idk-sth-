import express from "express";
import { userMiddleware } from "../middleware/user-middleware.js";
import {
  createSelfPerson,
  addRelative,
  getTreePeople,
} from "../controller/person.controller.js";
import { updatePerson} from "../controller/person.controller.js";

const router = express.Router();

router.post("/self", userMiddleware, createSelfPerson);
router.post("/relative", userMiddleware, addRelative);
router.get("/all", userMiddleware, getTreePeople);
router.patch("/:personId", userMiddleware, updatePerson);

export default router;