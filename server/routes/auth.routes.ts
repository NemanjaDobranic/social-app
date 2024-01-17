import { Router } from "express";
import { signIn, signOut } from "../controllers/auth.controller";

const router = Router();

router.route("/auth/signIn").post(signIn);
router.route("/auth/signOut").get(signOut);

export default router;
