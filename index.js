import CourseModel from "./model/course.model.js";
import LevelModel from "./model/level.model.js";

new LevelModel()
  .get()
  .then((levels) => console.log(levels.join(",")))
  .catch(console.error);

new CourseModel()
  .get()
  .then((levels) => console.log(levels.join(",")))
  .catch(console.error);
