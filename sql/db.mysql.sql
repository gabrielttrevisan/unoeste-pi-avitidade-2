create table course_levels (
	id int not null auto_increment primary key,
	name varchar(64) not null,
	description varchar(128)
);

create table courses (
	id int not null auto_increment primary key,
	slug varchar(128) not null,
	author varchar(128) not null,
	price_with_discount decimal(10,2) default null,
	price decimal(10,2) not null,
	start_at TIMESTAMP default current_timestamp(),
	duration int not null,
	highlight tinyint default 0,
	spots_available int not null,
	title varchar(128) not null,
	description text not null,
	level_id int not null,
	foreign key (level_id) references course_levels(id),
	unique (slug),
);

create table course_review (
	id int not null auto_increment primary key,
	stars tinyint not null,
	description varchar(128),
	course_id int not null,
	foreign key (course_id) references courses(id)
);