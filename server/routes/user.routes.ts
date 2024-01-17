import { Router } from "express";
import {
  list,
  create,
  read,
  update,
  remove,
  userByID,
} from "../controllers/user.controller";
import {
  requireSignIn,
  hasAuthorization,
} from "../controllers/auth.controller";

const router = Router();

router.route("/api/users").get(list).post(create);

router.param("userId", userByID);
router
  .route("/api/users/:userId")
  .get(requireSignIn, read)
  .put(requireSignIn, hasAuthorization, update)
  .delete(requireSignIn, hasAuthorization, remove);

export default router;
