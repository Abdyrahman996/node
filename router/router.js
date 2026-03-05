import { Router } from "express";
import PostController from "../controller/PostController";

const router = new Router()

router.post("/sport",PostController.create)
router.get("/sport",PostController.getAll)
router.get("/sport:id",()=> {}) 
router.put("/sport:id",()=> {})
router.delete("/sport:id",()=> {})

export default router