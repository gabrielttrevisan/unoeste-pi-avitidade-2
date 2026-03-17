import { Router } from "express";
import CourseController from "../controller/course.contoller.js";

const courseRouter = Router();
const courseController = new CourseController();

courseRouter.get("/", courseController.get);
courseRouter.delete("/:id", courseController.delete);
courseRouter.put("/:id", courseController.update);
courseRouter.post("/", courseController.create);

export default courseRouter;
