insert into course_levels
    (name, description)
    values ('intermediário', NULL), ('básico', NULL), ('avançado', NULL);

INSERT INTO courses
    (slug, author, price_with_discount, 
    price, duration, highlight, spots_available, 
    description, level_id, title)
VALUES
    ('curso-teste', 'Gabriel o Testador', 50, 60, "1 semana", 0, 10, '', 2, "Curso Teste"),
    ('curso-teste-dois', 'Januário', 550, 600, "2 meses", 0, 22, '', 3, "Curso Teste Dois"),
    ('curso-teste', 'Pederneiras, Alberto', 180, 200, "1 mês", 0, 8, '', 2, "Curso Qualquer"),
    ('oito-oito', 'Leandro', 5445.89, 6000, "8 meses", 0, 36, '', 2, "Curso Teste Oito")
;

insert into course_review 
	(stars, course_id)
values 
	(5, 1), (3, 1), (4.5, 1), (5, 1), (5, 1), (3.5, 1),
	(4.5, 2), (2.3, 2), (2, 2), (5, 2), (5, 2), (4, 2),
    (2, 3), (5, 3), (5, 2), (4, 3),
    (5, 4), (3, 4), (4.5, 4), (5, 4),
;