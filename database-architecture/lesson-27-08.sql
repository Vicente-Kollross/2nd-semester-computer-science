CREATE DATABASE biblioteca;
USE biblioteca;
CREATE TABLE autor (
  id int NOT NULL AUTO_INCREMENT,
  nome char(45) DEFAULT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE editora (
  cnpj varchar(14) NOT NULL,
  nome char(45) DEFAULT NULL,
  PRIMARY KEY (cnpj)
);

CREATE TABLE `livro` (
  id int NOT NULL AUTO_INCREMENT,
  nome char(45) DEFAULT NULL,
  tema char(45) DEFAULT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE ficha_c (
  id_tabela int PRIMARY KEY NOT NULL AUTO_INCREMENT,
  id_autor int NOT NULL,
  id_livro int NOT NULL UNIQUE,
  cnpj_editora varchar(45) NOT NULL,
  FOREIGN KEY (id_autor) REFERENCES autor (id),
  FOREIGN KEY (id_livro) REFERENCES livro (id),
  FOREIGN KEY (cnpj_editora) REFERENCES editora (cnpj)
  )


