import { Router } from "express";
import { signIn, signOut } from "../controllers/auth.controller";

const router = Router();

router.route("/auth/sign-in").post(signIn);
router.route("/auth/sign-out").get(signOut);

export default router;
