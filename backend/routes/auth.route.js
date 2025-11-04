import express from "express";
import { SignUp, SignIn, SignOut } from "../controller/auth.js";

const router = express.Router();

router.post("/SignUp", SignUp);
router.post("/SignIn", SignIn);
router.post("/SignOut", SignOut);

export default router;
