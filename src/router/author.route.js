import controller from "../controller/author.controller.js";
import { Router } from "express";

const router = Router();

router
    .post("/", controller.create)
    .get("/", controller.findAll)
    .put("/:id", controller.findBy)

export default router;
