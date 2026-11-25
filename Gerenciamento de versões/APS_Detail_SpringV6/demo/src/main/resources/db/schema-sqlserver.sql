-- Script de criacao do banco APS_Detail_EsteticaAutomotiva (SQL Server)
-- Gerado a partir das entidades JPA do projeto. Como o application.properties usa
-- spring.jpa.hibernate.ddl-auto=none, o banco precisa existir antes de subir a API.
-- Se voce ja possui o seu script/backup do banco, use o seu e ignore este arquivo.

IF DB_ID('APS_Detail_EsteticaAutomotiva') IS NULL CREATE DATABASE APS_Detail_EsteticaAutomotiva;
GO
USE APS_Detail_EsteticaAutomotiva;
GO

CREATE TABLE CategoriaClientes (
    codigo    INT IDENTITY(1,1) PRIMARY KEY,
    descricao VARCHAR(50) NOT NULL
);

CREATE TABLE CategoriaVeiculos (
    codigo    BIGINT IDENTITY(1,1) PRIMARY KEY,
    descricao VARCHAR(50) NOT NULL
);

CREATE TABLE Pessoas (
    codigo BIGINT IDENTITY(1,1) PRIMARY KEY,
    nome   VARCHAR(50) NOT NULL,
    cpf    VARCHAR(14) NOT NULL UNIQUE,
    fone   VARCHAR(15) NOT NULL,
    status INT NOT NULL,
    email  VARCHAR(70) NOT NULL
);

CREATE TABLE Funcionarios (
    funcionarioId BIGINT PRIMARY KEY REFERENCES Pessoas(codigo),
    salario FLOAT NOT NULL
);

CREATE TABLE Clientes (
    clienteId  BIGINT PRIMARY KEY REFERENCES Pessoas(codigo),
    observacao VARCHAR(100) NULL,
    clienteAvl INT NOT NULL REFERENCES CategoriaClientes(codigo)
);

CREATE TABLE Veiculos (
    placa      VARCHAR(7) PRIMARY KEY,
    modelo     VARCHAR(40) NOT NULL,
    cor        VARCHAR(20) NOT NULL,
    status     INT NOT NULL,
    veiculoCat BIGINT NOT NULL REFERENCES CategoriaVeiculos(codigo),
    veiculoCli BIGINT NOT NULL REFERENCES Clientes(clienteId)
);

CREATE TABLE Checklists (
    id            BIGINT IDENTITY(1,1) PRIMARY KEY,
    data          DATETIME2 NOT NULL,
    veiculoCh     VARCHAR(7) NOT NULL REFERENCES Veiculos(placa),
    funcionarioCh BIGINT NOT NULL REFERENCES Funcionarios(funcionarioId)
);

CREATE TABLE Itens (
    codigo   BIGINT IDENTITY(1,1) PRIMARY KEY,
    nomeItem VARCHAR(40) NOT NULL
);

CREATE TABLE ItensChecklist (
    checklistCod BIGINT NOT NULL REFERENCES Checklists(id),
    itemCod      BIGINT NOT NULL REFERENCES Itens(codigo),
    status       INT NOT NULL,
    obs          VARCHAR(100) NULL,
    qtd          BIGINT NOT NULL,
    PRIMARY KEY (checklistCod, itemCod)
);

CREATE TABLE OrdensDeServico (
    codigo        BIGINT IDENTITY(1,1) PRIMARY KEY,
    entrada       DATETIME2 NOT NULL,
    saida         DATETIME2 NULL,
    status        INT NOT NULL,
    funcionarioId BIGINT NOT NULL REFERENCES Funcionarios(funcionarioId),
    checklistId   BIGINT NOT NULL UNIQUE REFERENCES Checklists(id)
);

CREATE TABLE Pagamentos (
    codigo BIGINT IDENTITY(1,1) PRIMARY KEY,
    tipo   VARCHAR(20) NOT NULL
);

CREATE TABLE PagamentosOS (
    osCod        BIGINT NOT NULL REFERENCES OrdensDeServico(codigo),
    pagamentoCod BIGINT NOT NULL REFERENCES Pagamentos(codigo),
    status       INT NOT NULL,
    valor        FLOAT NOT NULL,
    data         DATETIME2 NOT NULL,
    PRIMARY KEY (osCod, pagamentoCod)
);

CREATE TABLE Servicos (
    codigo    BIGINT IDENTITY(1,1) PRIMARY KEY,
    descricao VARCHAR(100) NOT NULL,
    valor     DECIMAL(19,2) NOT NULL
);

CREATE TABLE ServicosOS (
    servicoCod   BIGINT NOT NULL REFERENCES Servicos(codigo),
    osCod        BIGINT NOT NULL REFERENCES OrdensDeServico(codigo),
    qtd          BIGINT NOT NULL,
    valorAplicado DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (servicoCod, osCod)
);
GO

-- View usada por PessoaRepository.chamarViewCliente() (select * from vw_Clientes)
CREATE VIEW vw_Clientes AS
SELECT p.codigo, p.nome, p.cpf, p.fone, p.status, p.email, c.observacao, cc.descricao AS categoria
FROM Pessoas p
JOIN Clientes c ON c.clienteId = p.codigo
JOIN CategoriaClientes cc ON cc.codigo = c.clienteAvl;
GO
