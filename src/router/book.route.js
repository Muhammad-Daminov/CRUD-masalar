import { Router } from "express";
import controller from "../controller/book.controller.js";


const router = Router();

router
    .post("/", controller.create)
    .get("/", controller.findAll)
    .get("/:id", controller.findBy)
    .put("/:id", controller.update)
    .delete('/:id',controller.remove)

export default router;
