import { Router } from "express";
import {
  list,
  create,
  read,
  update,
  remove,
  userByID,
} from "../controllers/user.controller";

const router = Router();

router.route("/api/users").get(list).post(create);
router.route("/api/users/:userId").get(read).put(update).delete(remove);
router.param("userId", userByID);

export default router;
