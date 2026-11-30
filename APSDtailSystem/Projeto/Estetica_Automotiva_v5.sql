CREATE DATABASE APS_Detail_EsteticaAutomotiva
GO

USE APS_Detail_EsteticaAutomotiva
GO

CREATE TABLE Pessoas
(
	codigo		int	IDENTITY		not null,
	nome		varchar(50)			not null,
	status		int					not null,
	cpf			varchar(14)			not null,
	fone		varchar(15)			not null,
	email		varchar(70)			not null

	-- CONSTRAINT --
	CONSTRAINT pk_pessoas		PRIMARY KEY (codigo),
	CONSTRAINT ck_pessoaStatus	CHECk		(status IN(1,2)),
	CONSTRAINT uq_pessoaCpf		UNIQUE		(cpf)
)
GO

CREATE TABLE CategoriaClientes
(
	codigo		int IDENTITY	not null,
	descricao	varchar(50)		not null

	-- CONSTRAINT --
	CONSTRAINT pk_categoriaClientes PRIMARY KEY (codigo)
)
GO

CREATE TABLE Funcionarios
(
	salario			decimal(10,2)	not null,
	funcionarioId	int				not null,
	cargo			varchar(20)		not null CONSTRAINT df_FuncionariosCargo	 DEFAULT ('FUNCIONARIO')
	
	-- CONSTRAINT --
	CONSTRAINT pk_funcionarioId		 PRIMARY KEY(funcionarioId),
	CONSTRAINT fk_funcionarioId		 FOREIGN KEY(funcionarioId) references Pessoas(codigo) ON DELETE NO ACTION,
	
)
GO


CREATE TABLE Clientes
(
	observacao		varchar(100)	    null,
	clienteId		int				not null,
	clienteAvl		int				not null		

	-- CONSTRAINT --
	CONSTRAINT	pk_clienteId PRIMARY KEY(clienteId),
	CONSTRAINT	fk_clienteId  FOREIGN KEY(clienteId)  references Pessoas(codigo) ON DELETE NO ACTION,
	CONSTRAINT	fk_clienteAvl FOREIGN KEY(clienteAvl) references CategoriaClientes(codigo) ON DELETE NO ACTION
)
GO


CREATE TABLE CategoriaVeiculos
(	
	codigo			int	IDENTITY			not null,
	descricao		varchar(50)				not null

	-- CONSTRAINT --
	CONSTRAINT pk_categoriaVeiculos PRIMARY KEY (codigo)
)
GO

CREATE TABLE Itens
(
	codigo		int IDENTITY	not null,
	nomeItem	varchar(40)		not null

	-- CONSTRAINT --
	CONSTRAINT pk_Itens PRIMARY KEY (codigo)
)
GO

CREATE TABLE Pagamentos
(
	codigo		int	IDENTITY	not null,
	tipo		varchar(20)		not null

	-- CONSTRAINT --
	CONSTRAINT pk_codigoPagamentos PRIMARY KEY (codigo)
)
GO

CREATE TABLE Servicos
(
	codigo		int IDENTITY	not null,
	descricao	varchar(100)	not null,
	valor		DECIMAL(10,2)	not null

	-- CONSTRAINT --
	CONSTRAINT pk_codigoServico	PRIMARY KEY(codigo)
)
GO

CREATE TABLE Veiculos
(
	placa		varchar(7)	not null,
	cor			varchar(20) not null,
	modelo		varchar(40) not null,
	status		int			not null,
	veiculoCat	int			not null,
	veiculoCli	int			not null

	--CONSTRAINT--
	CONSTRAINT	pk_veiculos			PRIMARY KEY(placa),
	CONSTRAINT	fk_veiculoCategoria FOREIGN KEY(veiculoCat) references CategoriaVeiculos(codigo) ON DELETE NO ACTION,
	CONSTRAINT	fk_veiculoCliente	FOREIGN KEY(veiculoCli) references Clientes(clienteId)		 ON DELETE NO ACTION,
	CONSTRAINT	ck_veiculoStatus	CHECK(status IN(1,2))	
)
GO

CREATE TABLE Checklists
(
	id				int	IDENTITY	not null,
	data			DATETIME		not null,
	veiculoCh		varchar(7)		not null,
	funcionarioCh	int				not null,

	--CONSTRAINT--
	CONSTRAINT pk_checklistId			PRIMARY KEY(id),
	CONSTRAINT fk_veiculoChecklist		FOREIGN KEY(veiculoCh)	   references Veiculos(placa)				ON DELETE NO ACTION,
	CONSTRAINT fk_funcionarioChecklist	FOREIGN KEY(funcionarioCh) references Funcionarios(funcionarioId)	ON DELETE NO ACTION
)
GO

CREATE TABLE OrdensDeServico
(
	codigo			int IDENTITY	not null,
	status			int				not null,
	entrada			DATETIME		not null,
	saida			DATETIME		    null,
	funcionarioId	int				not null,
	checklistId		int	UNIQUE		not null,

	-- CONSTRAINT -- 
	CONSTRAINT pk_osCodigo		 PRIMARY KEY(codigo),
	CONSTRAINT fk_funcionarioCod FOREIGN KEY(funcionarioId) references Funcionarios(funcionarioId) ON DELETE NO ACTION,
	CONSTRAINT fk_checklistCod	 FOREIGN KEY(checklistId)	references Checklists  (id)			   ON DELETE NO ACTION,
	CONSTRAINT ck_osStatus		 CHECK		(status IN (1,2,3)),              
	CONSTRAINT ck_osSaida		 CHECK		(saida IS NULL OR saida >= entrada)
)
GO

---------------------------- ASSOCIATIVAS -----------------------------

CREATE TABLE ItensChecklist
(	
	qtd				int				not null,
	status			int				not null,
	obs				varchar(100)		null,
	checklistCod	int				not null,
	itemCod			int				not null,

	-- CONSTRAINT -- 
	CONSTRAINT pk_itensChecklistId		PRIMARY KEY(checklistCod, itemCod),
	CONSTRAINT fk_checklist				FOREIGN KEY(checklistCod) references Checklists(id) ON DELETE NO ACTION,
	CONSTRAINT fk_itemCod				FOREIGN KEY(itemCod)	  references Itens(codigo)  ON DELETE NO ACTION,
	CONSTRAINT ck_itensChecklistStatus	CHECK (status IN (1,2)),
	CONSTRAINT ck_itensChecklistQtd		CHECK (qtd > 0)
)
GO


CREATE TABLE ServicosOs
(
	qtd				int				not null,
	osCod			int				not null,
	servicoCod		int				not null,
	valorAplicado	Decimal(10,2)	not null,

	-- CONSTRAINT --
	CONSTRAINT pk_servicosOsId	 PRIMARY KEY(osCod, servicoCod),
	CONSTRAINT fk_ordemServicoId FOREIGN KEY(osCod)		 references	OrdensDeServico(codigo) ON DELETE NO ACTION,
	CONSTRAINT fk_servicoId		 FOREIGN KEY(servicoCod) references Servicos(codigo)		ON DELETE NO ACTION,
	CONSTRAINT ck_servicosOsQtd	 CHECK (qtd > 0)
)
GO

CREATE TABLE PagamentosOS
(
	valor			DECIMAL(10,2)	not null,
	status			int				not null,
	osCod			int				not null,
	pagamentoCod	int				not null,
	data			DATETIME		not null

	-- CONSTRAINT --
	CONSTRAINT pk_pagamentosOsId	PRIMARY KEY(osCod, pagamentoCod),
	CONSTRAINT fk_osCodigo			FOREIGN KEY(osCod)			references OrdensDeServico(codigo) ON DELETE NO ACTION,
	CONSTRAINT fk_pagamentoCodigo	FOREIGN KEY(pagamentoCod)	references Pagamentos(codigo)	   ON DELETE NO ACTION,
	CONSTRAINT ck_status			CHECK	   (status in(1,2)),
	CONSTRAINT ck_valor				CHECK	   (valor > 0)
)
GO

---------------------------------------------------------------------------------------------------
--------------------------------- INSERTS NAS TABELAS ---------------------------------------------
---------------------------------------------------------------------------------------------------

------------------------------------------------------------
-- 1) PESSOAS (1-5 funcionários | 6-10 clientes)
------------------------------------------------------------
INSERT INTO Pessoas (nome, status, cpf, fone, email) VALUES
('Victor Gomes',		   1, '589.678.945-16', '(17) 99745-8875', 'victorgomes02@gmail.com'),
('Marcos Eduardo',		   1, '568.544.231-89', '(17) 98856-5544', 'marcosdani06@gmail.com'),
('Carlos Eduardo Silva',   1, '111.111.111-11', '(11) 91111-1111', 'carlos.silva@apsdetail.com'),
('Mariana Souza Lima',     1, '222.222.222-22', '(11) 92222-2222', 'mariana.lima@apsdetail.com'),
('Rafael Santos Costa',    1, '333.333.333-33', '(11) 93333-3333', 'rafael.costa@apsdetail.com'),
('Juliana Pereira Alves',  1, '444.444.444-44', '(11) 94444-4444', 'juliana.alves@apsdetail.com'),
('Bruno Henrique Rocha',   2, '555.555.555-55', '(11) 95555-5555', 'bruno.rocha@apsdetail.com'),
('Fernanda Oliveira',      1, '666.666.666-66', '(11) 96666-6666', 'fernanda.oliveira@gmail.com'),
('Ricardo Almeida',        1, '777.777.777-77', '(11) 97777-7777', 'ricardo.almeida@hotmail.com'),
('Patricia Gomes Ribeiro', 1, '888.888.888-88', '(11) 98888-8888', 'patricia.ribeiro@outlook.com'),
('Thiago Martins',         2, '999.999.999-99', '(11) 99999-9999', 'thiago.martins@gmail.com'),
('Luciana Ferreira Dias',  1, '123.456.789-00', '(11) 90000-0000', 'luciana.dias@gmail.com')
GO

------------------------------------------------------------
-- 2) CATEGORIA CLIENTES
------------------------------------------------------------
INSERT INTO CategoriaClientes (descricao) VALUES
('Bronze'),
('Prata'),
('Ouro'),
('Platina'),
('Diamante'),
('Cliente Novo'),
('Cliente Recorrente'),
('Cliente VIP'),
('Frotista'),
('Parceiro')
GO

------------------------------------------------------------
-- 3) FUNCIONARIOS (pessoas 1 a 5)
------------------------------------------------------------
INSERT INTO Funcionarios (salario, funcionarioId, cargo) VALUES
(3500.00, 1, 'ADMINISTRADOR'),
(2800.00, 2, 'ADMINISTRADOR'),
(2500.00, 3, ''),
(3200.00, 4, ''),
(2200.00, 5, '')
GO

------------------------------------------------------------
-- 4) CLIENTES (pessoas 6 a 10)
------------------------------------------------------------
INSERT INTO Clientes (observacao, clienteId, clienteAvl) VALUES
('Prefere atendimento pela manhã',          6,  1),
('Cliente desde a inauguração',             7,  3),
(NULL,                                      8,  2),
('Possui frota de 3 veículos',              9,  9),
('Solicita sempre cera de carnaúba',        10, 8)
GO

------------------------------------------------------------
-- 5) CATEGORIA VEICULOS
------------------------------------------------------------
INSERT INTO CategoriaVeiculos (descricao) VALUES
('Hatch'),
('Sedan'),
('SUV'),
('Picape'),
('Utilitário'),
('Esportivo'),
('Van'),
('Moto'),
('Conversível'),
('Caminhonete')
GO

------------------------------------------------------------
-- 6) ITENS (itens de checklist)
------------------------------------------------------------
INSERT INTO Itens (nomeItem) VALUES
('Pneus'),
('Estepe'),
('Macaco'),
('Triângulo de sinalização'),
('Tapetes'),
('Rádio / Multimídia'),
('Faróis'),
('Lanternas'),
('Retrovisores'),
('Para-choques')
GO

------------------------------------------------------------
-- 7) PAGAMENTOS (formas de pagamento)
------------------------------------------------------------
INSERT INTO Pagamentos (tipo) VALUES
('Dinheiro'),
('Pix'),
('Cartão de Débito'),
('Cartão de Crédito'),
('Boleto'),
('Transferência'),
('Cheque'),
('Vale Combustível'),
('Crédito em Loja'),
('Carnê')
GO

------------------------------------------------------------
-- 8) SERVICOS
------------------------------------------------------------
INSERT INTO Servicos (descricao, valor) VALUES
('Lavagem Simples',                  40.00),
('Lavagem Completa',                 80.00),
('Polimento Técnico',               350.00),
('Cristalização de Pintura',        450.00),
('Vitrificação de Pintura',         900.00),
('Higienização Interna',            250.00),
('Hidratação de Bancos de Couro',   180.00),
('Lavagem de Motor',                 90.00),
('Revitalização de Plásticos',      120.00),
('Aplicação de Cera de Carnaúba',   150.00)
GO

------------------------------------------------------------
-- 9) VEICULOS (veiculoCli = clientes 6 a 10)
------------------------------------------------------------
INSERT INTO Veiculos (placa, cor, modelo, status, veiculoCat, veiculoCli) VALUES
('ABC1D23', 'Preto',    'Volkswagen Gol',        1, 1,  6),
('DEF4G56', 'Branco',   'Toyota Corolla',        1, 2,  7),
('GHI7J89', 'Prata',    'Jeep Compass',          1, 3,  8),
('JKL0M12', 'Vermelho', 'Fiat Toro',             1, 4,  9),
('MNO3P45', 'Azul',     'Chevrolet Onix',        1, 1, 10),
('PQR6S78', 'Cinza',    'Honda Civic',           1, 2,  6),
('STU9V01', 'Preto',    'Hyundai Creta',         1, 3,  7),
('VWX2Y34', 'Branco',   'Ford Ranger',           2, 10, 9),
('YZA5B67', 'Amarelo',  'Chevrolet Camaro',      1, 6,  8),
('BCD8E90', 'Prata',    'Mercedes-Benz Sprinter',1, 7,  9)
GO

------------------------------------------------------------
-- 10) CHECKLISTS (veiculoCh = placa | funcionarioCh = 1 a 5)
------------------------------------------------------------
INSERT INTO Checklists (data, veiculoCh, funcionarioCh) VALUES
('2026-11-03 08:30:00', 'ABC1D23', 1),
('2026-11-03 09:15:00', 'DEF4G56', 2),
('2026-11-04 10:00:00', 'GHI7J89', 3),
('2026-11-04 14:20:00', 'JKL0M12', 1),
('2026-11-05 08:45:00', 'MNO3P45', 4),
('2026-11-05 11:30:00', 'PQR6S78', 2),
('2026-11-06 09:00:00', 'STU9V01', 3),
('2026-11-06 15:10:00', 'VWX2Y34', 5),
('2026-11-07 10:40:00', 'YZA5B67', 4),
('2026-11-07 13:25:00', 'BCD8E90', 1)
GO

------------------------------------------------------------
-- 11) ORDENS DE SERVICO
-- status: 1 = Aberta | 2 = Em andamento | 3 = Finalizada
-- (saida NULL nas OS ainda não finalizadas)
------------------------------------------------------------
INSERT INTO OrdensDeServico (status, entrada, saida, funcionarioId, checklistId) VALUES
(3, '2026-11-03 08:45:00', '2026-11-03 12:30:00', 1, 1),
(3, '2026-11-03 09:30:00', '2026-11-03 17:00:00', 2, 2),
(3, '2026-11-04 10:15:00', '2026-11-05 16:00:00', 3, 3),
(3, '2026-11-04 14:30:00', '2026-11-04 18:00:00', 1, 4),
(3, '2026-11-05 09:00:00', '2026-11-05 11:30:00', 4, 5),
(2, '2026-11-05 11:45:00', NULL,                  2, 6),
(2, '2026-11-06 09:15:00', NULL,                  3, 7),
(1, '2026-11-06 15:30:00', NULL,                  5, 8),
(1, '2026-11-07 10:55:00', NULL,                  4, 9),
(1, '2026-11-07 13:40:00', NULL,                  1, 10)
GO

---------------------------- ASSOCIATIVAS -----------------------------

------------------------------------------------------------
-- 12) ITENS CHECKLIST (PK composta: checklistCod + itemCod)
-- status: 1 = OK | 2 = Com avaria / ausente
------------------------------------------------------------
INSERT INTO ItensChecklist (qtd, status, obs, checklistCod, itemCod) VALUES
(4, 1, 'Pneus em bom estado',                   1,  1),
(1, 1, NULL,                                    2,  2),
(1, 2, 'Macaco ausente',                        3,  3),
(1, 1, NULL,                                    4,  4),
(4, 1, 'Tapetes originais de borracha',         5,  5),
(1, 1, 'Multimídia funcionando',                6,  6),
(2, 2, 'Farol esquerdo com trinca',             7,  7),
(2, 1, NULL,                                    8,  8),
(2, 2, 'Retrovisor direito com arranhões',      9,  9),
(2, 2, 'Para-choque dianteiro amassado',        10, 10)
GO

------------------------------------------------------------
-- 13) SERVICOS OS (PK composta: osCod + servicoCod)
------------------------------------------------------------
INSERT INTO ServicosOs (qtd, osCod, servicoCod, valorAplicado) VALUES
(1, 1,  2,  80.00),
(1, 2,  3, 350.00),
(1, 3,  5, 900.00),
(1, 4,  6, 250.00),
(1, 5,  1,  40.00),
(1, 6,  7, 180.00),
(1, 7,  4, 450.00),
(1, 8,  8,  90.00),
(1, 9,  9, 120.00),
(1, 10, 10, 150.00)
GO

------------------------------------------------------------
-- 14) PAGAMENTOS OS (PK composta: osCod + pagamentoCod)
-- status: 1 = Pendente | 2 = Pago
------------------------------------------------------------
INSERT INTO PagamentosOS (valor, status, osCod, pagamentoCod, data) VALUES
(80.00,  2, 1,  2, '2026-11-03 12:30:00'),
(350.00, 2, 2,  4, '2026-11-03 17:00:00'),
(900.00, 2, 3,  4, '2026-11-05 16:00:00'),
(250.00, 2, 4,  1, '2026-11-04 18:00:00'),
(40.00,  2, 5,  3, '2026-11-05 11:30:00'),
(180.00, 1, 6,  2, '2026-11-05 11:45:00'),
(450.00, 1, 7,  4, '2026-11-06 09:15:00'),
(90.00,  1, 8,  1, '2026-11-06 15:30:00'),
(120.00, 1, 9,  2, '2026-11-07 10:55:00'),
(150.00, 1, 10, 3, '2026-11-07 13:40:00')
GO

--------------------------------------------------------------------------------------
----------------------- Views do Sistema ---------------------------------------------
--------------------------------------------------------------------------------------


CREATE VIEW vw_Clientes
AS
SELECT c.clienteId, p.nome
FROM Clientes c
INNER JOIN Pessoas p ON p.codigo = c.clienteId
GO

------------------------------------------------------------------------------------------------------------------------------------
-- Finalidade: Apresentar cada ordem de serviço com seus dados principais, veículo, cliente e funcionário responsável.
-- Tabelas envolvidas: OrdensDeServico, Checklists, Veiculos, Clientes, Pessoas e Funcionarios.
-- Regras sugeridas: Relacionar OS ao checklist por checklistId; checklist ao veículo por veiculoCh; 
-- veículo ao cliente por veiculoCli; OS ao funcionário por funcionarioId. Exibir datas, status e identificação do cliente/veículo.
------------------------------------------------------------------------------------------------------------------------------------

CREATE VIEW vw_OrdemServicoDetalhadas
AS 
	select p.nome 'Cliente' , v.modelo, v.placa, os.entrada, os.saida,
	case os.status
			when 1 then 'Aguardando'
			when 2 then 'Em Andamento'
			when 3 then 'Finalizada'
			else 'Cancelada' end Situacao_Os
	from Pessoas as p INNER JOIN Clientes as c ON p.codigo = c.clienteId INNER JOIN
		 Veiculos as v ON c.clienteId = v.veiculoCli INNER JOIN Checklists as chk 
		 ON v.placa = chk.veiculoCh INNER JOIN OrdensDeServico as os 
		 ON chk.id = os.checklistId INNER JOIN Funcionarios as f
		 ON os.funcionarioId = f.funcionarioId
GO

------------------------------------------------------------------------------------------------------------------------------------
-- Finalidade: Consultar pagamentos com dados da OS, cliente e forma de pagamento.
-- Tabelas envolvidas: PagamentosOS, Pagamentos, OrdensDeServico, Checklists, Veiculos, Clientes e Pessoas.
-- Regras sugeridas: Exibir OS, cliente, placa, tipo de pagamento, valor, data e status do pagamento. 
-- Evitar somar linhas duplicadas quando houver mais de um relacionamento.
------------------------------------------------------------------------------------------------------------------------------------

CREATE VIEW vw_PagamentosDetalhados
AS
	select p.nome 'Cliente', v.modelo 'Veiculo', v.placa 'Placa', os.codigo 'Código Os', pa.tipo 'Tipo Pagamento', pOs.valor, pOs.data,
	case pOs.status
			when 1 then 'Aguardando Pagamento'
			when 2 then 'Pagamento Concluído'
			else 'Pagamento Resusado' end Situacao_PagamentoOs
	from Pessoas as p INNER JOIN Clientes as c ON p.codigo = c.clienteId
		 INNER JOIN veiculos as v ON c.clienteId = v.veiculoCli
		 INNER JOIN Checklists as chk ON v.placa = chk.veiculoCh
		 INNER JOIN OrdensDeServico as os ON chk.id = os.checklistId
		 INNER JOIN PagamentosOS as pOs ON os.codigo = pOs.osCod 
		 INNER JOIN Pagamentos as pa ON pOs.pagamentoCod = pa.codigo
GO

----------------------------------------------------------------------------------------------------------------------------------
-- Finalidade: Consultar o histórico de ordens de serviço de cada veículo.
-- Tabelas envolvidas: Veiculos, Checklists, OrdensDeServico, ServicosOs e Servicos.
-- Regras sugeridas: Apresentar placa, modelo, datas de entrada/saída, status da OS e serviços executados. 
-- Uma OS com vários serviços poderá gerar várias linhas.
-----------------------------------------------------------------------------------------------------------------------------------

CREATE VIEW vw_HistoricoVeiculo
AS
	select v.modelo 'Veículo', v.placa 'Placa', os.codigo 'N° Ordem de Serviço', os.entrada 'Entrada', os.saida 'Saida', se.descricao 'serviço',
		   case os.status
					when 1 then 'Aguardando'
					when 2 then 'Em Andamento'
					when 3 then 'Finalizada'
					else 'Cancelada' end SituacaoOs
	from Veiculos as v INNER JOIN Checklists as chk
		 ON v.placa = chk.veiculoCh INNER JOIN OrdensDeServico as os
		 ON chk.id = os.checklistId INNER JOIN ServicosOs as sOs
		 ON os.codigo = sOs.osCod INNER JOIN Servicos as se
		 ON sOs.servicoCod = se.codigo
GO



--------------------------------------------------------------------------------------
----------------------- Procedures do Sistema ----------------------------------------
--------------------------------------------------------------------------------------

CREATE PROCEDURE sp_FinalizarOS
    @osCod INT
AS
BEGIN
    -- NOCOUNT: sem ele o JDBC enxerga o "N linhas afetadas" do UPDATE e não chega ao SELECT final
    SET NOCOUNT ON;

    UPDATE OrdensDeServico
    SET status = 3,
        saida  = GETDATE()
    WHERE codigo = @osCod;

    SELECT * FROM OrdensDeServico WHERE codigo = @osCod;
END
GO


---------------------------------------------------------------------------------------------------------------------------
-- Finalidade: Cadastrar uma pessoa e seu registro complementar como cliente.
-- Parâmetros/retorno: @nome, @status, @cpf, @fone, @email, @observacao e @clienteAvl (tipos compatíveis com as colunas).
-- Tabelas envolvidas: Pessoas e Clientes.
-- Regras sugeridas: Validar CPF único e categoria existente; inserir primeiro em Pessoas; capturar SCOPE_IDENTITY(); 
-- inserir em Clientes usando o código gerado. Executar em transação.
---------------------------------------------------------------------------------------------------------------------------

CREATE PROCEDURE sp_CadastrarCliente(@nome varchar(50), @cpf varchar(14), 
				 @status int, @fone varchar(15), @observacao varchar(100), @email varchar(70), @clienteAvl int)
AS
	BEGIN
		-- começando transação --
		begin tran
			-- começando try/catch
			begin try
				-- Validando cpf unico
				IF EXISTS (select 1 from Pessoas as p where @cpf = p.cpf) 
					THROW 50001, 'CPF JÀ CADASTRADO', 1
				IF NOT EXISTS (select 1 from CategoriaClientes as cAc where @clienteAvl = cAc.codigo)
					THROW 50002, 'Categoria já cadastrada', 1
				-- inserindo na tabela Pessoa --
				insert into Pessoas(nome, cpf, status, fone, email)
							values(@nome, @cpf, @status, @fone, @email)
				-- Capturando o codigo --
				declare @codigo int = SCOPE_IDENTITY()
				-- inserindo na tabela clientes --
				insert into Clientes(observacao, clienteId, clienteAvl)
							values (@observacao, @codigo, @clienteAvl)
				commit tran
			end try
			begin catch
				IF @@TRANCOUNT > 0
					ROLLBACK tran;
				THROW;
			end catch
	end
GO

----------------------------------------------------------------------------------------------------------------------
-- Finalidade: Cadastrar veículo para um cliente existente.
-- Parâmetros/retorno: @placa, @cor, @modelo, @status, @veiculoCat e @veiculoCli.
-- Tabelas envolvidas: Veiculos e tabelas de referência.
-- Regras sugeridas: Validar cliente e categoria; validar placa duplicada; 
-- inserir o veículo. Não aceitar cliente inexistente ou inativo se essa for a regra adotada.
-----------------------------------------------------------------------------------------------------------------------

CREATE PROCEDURE sp_CadastrarVeiculo(@placa varchar(7), @cor varchar(20), @modelo varchar(40), @status int, @veiculoCat int, @veiculoCli int)
AS
BEGIN
    begin tran
        begin try
            IF NOT EXISTS(select 1 from Clientes as c where c.clienteId = @veiculoCli)
                THROW 50001, 'Cliente não cadastrado', 1
            IF NOT EXISTS(select 1 from CategoriaVeiculos as cv where cv.codigo = @veiculoCat)
                THROW 50002, 'Categoria não cadastrada', 1
            IF EXISTS(select 1 from Veiculos as v where v.placa = @placa)
                THROW 50003, 'Placa já cadastrada', 1

            insert into Veiculos(placa, cor, modelo, status, veiculoCat, veiculoCli)
                values(@placa, @cor, @modelo, @status, @veiculoCat, @veiculoCli)
            commit tran
        end try
        begin catch
            rollback tran;
            THROW;
        end catch
END
GO

--------------------------------------------------------------------------------------------------------------------
-- Finalidade: Abrir um checklist para um veículo, identificando o funcionário responsável.
-- Parâmetros/retorno: @veiculoCh, @funcionarioCh e, opcionalmente, @data.
-- Tabelas envolvidas: Checklists.
-- Regras sugeridas: Validar veículo e funcionário; usar GETDATE() quando a data não for informada; 
-- retornar o ID criado com SCOPE_IDENTITY().
--------------------------------------------------------------------------------------------------------------------

CREATE PROCEDURE sp_CriarChecklist(@veiculoCh varchar(7), @funcionarioCh int)
AS
	BEGIN
		-- iniciando a transação --
		begin tran
			-- iniciando try/catch
			begin try
					IF NOT EXISTS (select v.placa from Veiculos as v where @veiculoCh = v.placa)
						THROW 50001, 'Placa não Cadastrada', 1
					IF NOT EXISTS (select f.funcionarioId from Funcionarios f where @funcionarioCh = f.funcionarioId)
						THROW 50002, 'Funcionario não Cadastrado', 1
					-- inserindo na table --
					insert into Checklists(data, veiculoCh, funcionarioCh)
								values(GETDATE(), @veiculoCh, @funcionarioCh)
					-- pegando o id de checklist --
					declare @novoChecklist int = SCOPE_IDENTITY()
				commit tran
			end try
			begin catch
				rollback tran;
				THROW;
			end catch
		END
GO
--------------------------------------------------------------------------------------
----------------------- Functions do Sistema -----------------------------------------
--------------------------------------------------------------------------------------


CREATE FUNCTION fn_TotalOS (@osCod INT)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @total DECIMAL(10,2)

    SELECT @total = SUM(S.valor)
    FROM ServicosOs SO
    INNER JOIN Servicos S ON S.codigo = SO.servicoCod
    WHERE SO.osCod = @osCod

    RETURN ISNULL(@total, 0)
END
GO

-----------------------------------------------------------------------------------------------------------
-- Finalidade: Calcular o valor total dos serviços associados a uma ordem de serviço.
-- Parâmetros/retorno: @osCod INT; retorna DECIMAL(10,2).
-- Tabelas envolvidas: ServicosOs.
-- Regras sugeridas: Somar valorAplicado * qtd para a OS informada; retornar zero quando não houver itens. 
-- O valorAplicado é o preço efetivamente aplicado à OS.
-----------------------------------------------------------------------------------------------------------
CREATE FUNCTION fc_CalcTotalOs (@osCod int)
returns decimal(10,2)
AS
	BEGIN
		return(
			select SUM(sOs.qtd*sOs.valorAplicado)
			from ServicosOs as sOs 
			where sOs.osCod = @osCod
			)
	END
GO

select dbo.fc_CalcTotalOs(1) as Total_Pedido
GO

--------------------------------------------------------------------------------------------------------------
-- Finalidade: Calcular quanto já foi pago em uma ordem de serviço.
-- Parâmetros/retorno: @osCod INT; retorna DECIMAL(10,2).
-- Tabelas envolvidas: PagamentosOS.
-- Regras sugeridas: Somar valor apenas dos registros cujo status represente pagamento efetivamente realizado. 
-- Confirmar previamente qual código significa 'Pago' (os dados de exemplo indicam 2).
---------------------------------------------------------------------------------------------------------------

CREATE FUNCTION fc_TotalPagoOs(@osCod int)
RETURNS DECIMAL(10,2)
AS
	BEGIN
		return(
				select SUM(pOs.valor)
				from PagamentosOS as pOs
				where pOs.osCod = @osCod and 
					  pOs.status = 2 
			  )
	END
GO

------------------------------------------------------------------------------------------------------------------
-- Finalidade: Retornar a quantidade de ordens de serviço associadas a um cliente.
-- Parâmetros/retorno: @clienteId INT; retorna INT.
-- Tabelas envolvidas: Clientes, Veiculos, Checklists e OrdensDeServico.
-- Regras sugeridas: Contar OS cujo checklist aponta para veículo pertencente ao cliente informado.
------------------------------------------------------------------------------------------------------------------

CREATE FUNCTION fc_QuantidadeOsCliente(@clienteId int)
RETURNS int
AS 
	BEGIN
		RETURN(
				select COUNT(*)Qtd_OrdensServico
				from Clientes as c INNER JOIN Veiculos v
					 ON c.clienteId = v.veiculoCli INNER JOIN Checklists as chk
					 ON v.placa = chk.veiculoCh INNER JOIN OrdensDeServico as os
					 ON chk.id = os.checklistId
				where c.clienteId = @clienteId
			   )
	END
GO


--------------------------------------------------------------------------------------
----------------------- Triggers do Sistema ------------------------------------------
--------------------------------------------------------------------------------------

CREATE TRIGGER trg_PagamentoValorPositivo
ON PagamentosOS
AFTER INSERT, UPDATE
AS
BEGIN
    IF EXISTS (SELECT 1 FROM inserted WHERE valor <= 0)
    BEGIN
        RAISERROR('O valor do pagamento deve ser maior que zero.', 16, 1)
        ROLLBACK TRAN
    END
END
GO

 -- uma OS finalizada não pode voltar para outro status

CREATE OR ALTER TRIGGER trg_OsFinalizadaNaoReabre
ON OrdensDeServico
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF UPDATE(status)
       AND EXISTS (SELECT 1
                   FROM deleted d
                   INNER JOIN inserted i ON i.codigo = d.codigo
                   WHERE d.status = 3 AND i.status <> 3)
    BEGIN
        IF @@TRANCOUNT > 0
            ROLLBACK TRAN;
        THROW 50010, 'Uma OS finalizada não pode ser reaberta.', 1;
    END
END
GO

-- ao finalizar uma OS sem data de saída, preenche a saída automaticamente
CREATE OR ALTER TRIGGER trg_OsFinalizadaPreencheSaida
ON OrdensDeServico
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE os
    SET os.saida = CASE WHEN GETDATE() >= os.entrada THEN GETDATE() ELSE os.entrada END
    FROM OrdensDeServico os
    INNER JOIN inserted i ON i.codigo = os.codigo
    WHERE i.status = 3
      AND os.saida IS NULL;
END
GO