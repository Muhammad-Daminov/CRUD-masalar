import { Router } from "express";
import { validator } from "../middleware/validator.js";
import { PostValidation } from "../validation/post.validation.js";
import controller from "../controller/post.controller.js";

const router = Router();

router
  .post("/", validator(PostValidation.create), controller.create)
  .get("/", controller.findAll)
  .get("/:id", controller.findById)
  .patch("/:id", validator(PostValidation.update), controller.update)
  .delete("/:id", controller.remove)

export default router;
