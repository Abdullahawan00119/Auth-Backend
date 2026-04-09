import express from "express";
import { UserCreated, UserForm } from "../Controller/User.js";
const router = express.Router();

router.get("/", UserForm);
router.post("/signup", UserCreated);

export default router
