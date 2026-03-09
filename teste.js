import CourseController from "./controller/course.contoller.js";
import Course from "./dto/course.dto.js";
import Level from "./dto/level.dto.js";

const controller = new CourseController();

const capturandoLesmas = await controller.create(
  new Course({
    author: "Giuliano Salvatori",
    description: "Lorem ipsum dolor sit amet",
    duration: "6 meses",
    hightlight: true,
    level: new Level({
      id: 1,
    }),
    price: 250,
    priceWithDiscount: 210,
    review: null,
    spotsAvailable: 23,
    slug: "capturando-lesmas",
    startAt: new Date().toISOString(),
    title: "Capturando Lesmas",
  }),
);

const baratasOuFadas = await controller.create(
  new Course({
    author: "Arlindo P. Silveira",
    description: "Lorem ipsum dolor sit amet",
    duration: "2 meses",
    hightlight: false,
    level: new Level({
      id: 2,
    }),
    price: 88,
    priceWithDiscount: 120,
    review: null,
    spotsAvailable: 12,
    slug: "baratas-ou-fadas",
    startAt: new Date().toISOString(),
    title: "Desvendando o Mistério: Baratas ou Fadas",
  }),
);

console.log(await controller.get());

await controller.update({
  ...baratasOuFadas,
  slug: "misterio-baratas-ou-fadas",
});

console.log(await controller.get());

await controller.delete(capturandoLesmas.id);

console.log(await controller.get());
