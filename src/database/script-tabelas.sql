CREATE DATABASE caminho_desbravador;
USE caminho_desbravador;

CREATE TABLE tipo_conhecimento (
    id_tipo INT PRIMARY KEY AUTO_INCREMENT,
    descricao VARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO tipo_conhecimento (descricao)
VALUES
('desbravador'),
('conhece'),
('nao_conhece');

CREATE TABLE usuario (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    cpf CHAR(11) NOT NULL UNIQUE,
    data_nascimento DATE NOT NULL,
    senha VARCHAR(50) NOT NULL,
    id_tipo INT NOT NULL,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_tipo) REFERENCES tipo_conhecimento(id_tipo));

CREATE TABLE pergunta_quest (
    id_pergunta INT PRIMARY KEY AUTO_INCREMENT,
    pergunta VARCHAR(255) NOT NULL
);

INSERT INTO pergunta_quest (pergunta)
VALUES
('A'),
('B'),
('C'),
('D');
INSERT INTO pergunta_quest (pergunta)
VALUES
('E'),
('F');



CREATE TABLE resposta_questionario (
    id_resposta INT ,
    fk_usuario INT ,
    fk_pergunta INT ,
    data_resposta DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PKcomposta PRIMARY KEY (id_resposta,fk_usuario,fk_pergunta),
    FOREIGN KEY (fk_usuario) REFERENCES usuario(id_usuario),
    FOREIGN KEY (fk_pergunta)REFERENCES pergunta_quest(id_pergunta)
    
);

select * from resposta_questionario ;

SELECT u.nome,COUNT(DISTINCT CONCAT(r.fk_usuario, '_', r.data_resposta)) as total_questionarios
FROM usuario u LEFT JOIN resposta_questionario r ON u.id_usuario = r.fk_usuario
GROUP BY u.id_usuario, u.nome
ORDER BY total_questionarios DESC
LIMIT 10;
    

select fk_usuario as usuario ,fk_pergunta as pergunta , id_resposta as resposta 
from resposta_questionario
join usuario as u on u.id_usuario = fk_usuario
join pergunta_quest as p on p.id_pergunta = fk_pergunta;


