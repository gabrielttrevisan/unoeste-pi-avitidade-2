import LevelModel from "./model/level.model.js";

new LevelModel()
  .get()
  .then((levels) => console.log(levels.join(",")))
  .catch(console.error);
