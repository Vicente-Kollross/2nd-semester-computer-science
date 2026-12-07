CREATE SCHEMA `streaming`;

USE `streaming`;

CREATE TABLE Usuarios (
	id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE
);

CREATE TABLE Filmes (
	id_filme INT AUTO_INCREMENT PRIMARY KEY,
	titulo VARCHAR(100) NOT NULL,
    ano_lancamento INT
);

CREATE TABLE Avaliacoes (
	id_avaliacao INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_filme INT,
    avaliacao VARCHAR(200) NOT NULL,
    nota DECIMAL(3, 1),
    CHECK ( nota >= 0 and nota <= 10 ),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_filme) REFERENCES Filmes(id_filme)
);

ALTER TABLE Usuarios 
ADD data_registro DATE DEFAULT (CURRENT_DATE);

INSERT INTO Usuarios (nome, email) 
VALUES ('Example User', 'example@example.com');

INSERT INTO Filmes (id_filme, titulo, ano_lancamento) 
VALUES (1, 'A Odisseia', 2026);

INSERT INTO Avaliacoes (id_avaliacao, id_usuario, id_filme, avaliacao, nota) 
VALUES (1, 1, 1, 'Achei muito divertido e legal', 10.0);

DROP TABLE Avaliacoes




