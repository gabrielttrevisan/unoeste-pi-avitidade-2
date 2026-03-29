import { Router } from "express";
import LevelController from "../controller/level.controller.js";

const levelRouter = Router();
const controller = new LevelController();

levelRouter.get("/", controller.get);

export default levelRouter;
