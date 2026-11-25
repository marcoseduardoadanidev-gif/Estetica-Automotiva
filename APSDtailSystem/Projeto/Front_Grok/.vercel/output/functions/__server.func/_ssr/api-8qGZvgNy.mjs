//#region node_modules/.nitro/vite/services/ssr/assets/api-8qGZvgNy.js
var subs = /* @__PURE__ */ new Set();
function emit() {
	subs.forEach((fn) => fn());
}
function subscribe(fn) {
	subs.add(fn);
	return () => {
		subs.delete(fn);
	};
}
function brl(value) {
	const n = typeof value === "number" ? value : Number(value ?? 0);
	return new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL"
	}).format(Number.isFinite(n) ? n : 0);
}
function parseWhen(value) {
	if (!value) return null;
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? null : d;
}
function when(value) {
	const d = parseWhen(value);
	if (!d) return "—";
	return new Intl.DateTimeFormat("pt-BR", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(d);
}
function shortDay(value) {
	const d = parseWhen(value);
	if (!d) return "—";
	return new Intl.DateTimeFormat("pt-BR", {
		day: "2-digit",
		month: "2-digit"
	}).format(d);
}
function clock(value) {
	const d = parseWhen(value);
	if (!d) return "—";
	return new Intl.DateTimeFormat("pt-BR", {
		hour: "2-digit",
		minute: "2-digit"
	}).format(d);
}
function sameDay(a, b) {
	return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function stamp(d) {
	const p = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00`;
}
function osTone(status) {
	const s = String(status);
	if (s === "3" || s === "Finalizada" || s === "Confirmado") return "ok";
	if (s === "2" || s === "Em Andamento" || s === "Em andamento") return "ok";
	return "warn";
}
function osText(status) {
	if (status === 3) return "Finalizada";
	if (status === 2) return "Em andamento";
	if (status === 1) return "Pendente";
	return "Cancelada";
}
function agendaText(status) {
	if (status === 1) return "Pendente";
	if (status === 3) return "Finalizada";
	return "Confirmado";
}
function payText(status) {
	const s = String(status);
	if (s === "2" || s.toLowerCase().includes("conclu")) return "Pago";
	if (s === "1" || s.toLowerCase().includes("aguard")) return "Pendente";
	return "Recusado";
}
function initials(nome) {
	return nome.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "AP";
}
function firstName(nome) {
	return nome.trim().split(/\s+/)[0] ?? nome;
}
var BLURBS = {
	"Lavagem Simples": "Lavagem externa completa com shampoo neutro.",
	"Lavagem Completa": "Lavagem externa e interna com acabamento.",
	"Polimento Técnico": "Correção de imperfeições e brilho profundo.",
	"Cristalização de Pintura": "Camada de proteção e reflexo espelhado.",
	"Vitrificação de Pintura": "Proteção de pintura com durabilidade.",
	"Higienização Interna": "Limpeza completa do interior do veículo.",
	"Hidratação de Bancos de Couro": "Nutrição e maciez do couro.",
	"Lavagem de Motor": "Limpeza técnica do cofre do motor.",
	"Revitalização de Plásticos": "Restaura o brilho das peças plásticas.",
	"Aplicação de Cera de Carnaúba": "Brilho quente e proteção da pintura."
};
var ARTS = {
	"Lavagem Simples": "/media/foam.jpg",
	"Lavagem Completa": "/media/hero.jpg",
	"Polimento Técnico": "/media/polish.jpg",
	"Cristalização de Pintura": "/media/polish.jpg",
	"Vitrificação de Pintura": "/media/lights.jpg",
	"Higienização Interna": "/media/leather.jpg",
	"Hidratação de Bancos de Couro": "/media/leather.jpg",
	"Lavagem de Motor": "/media/interior.jpg",
	"Revitalização de Plásticos": "/media/lights.jpg",
	"Aplicação de Cera de Carnaúba": "/media/hero.jpg"
};
var TIMES = {
	"Lavagem Simples": "40 min",
	"Lavagem Completa": "1h 30min",
	"Polimento Técnico": "4h",
	"Cristalização de Pintura": "5h",
	"Vitrificação de Pintura": "6h",
	"Higienização Interna": "2h 30min",
	"Hidratação de Bancos de Couro": "1h 40min",
	"Lavagem de Motor": "1h",
	"Revitalização de Plásticos": "1h 20min",
	"Aplicação de Cera de Carnaúba": "1h 30min"
};
function blurb(tipo) {
	return BLURBS[tipo] ?? "Cuidado técnico para deixar o carro impecável.";
}
function serviceArt(tipo) {
	return ARTS[tipo] ?? "/media/sedan.jpg";
}
function duration(tipo) {
	return TIMES[tipo] ?? "1h";
}
function vehicleArt(cor) {
	const c = cor.toLowerCase();
	if (c.includes("branc") || c.includes("prat") || c.includes("cinz")) return "/media/white.jpg";
	return "/media/sedan.jpg";
}
function asRows(data) {
	return Array.isArray(data) ? data : [];
}
function mapOsView(data) {
	return asRows(data).map((row) => {
		if (Array.isArray(row)) return {
			cliente: String(row[0] ?? ""),
			modelo: String(row[1] ?? ""),
			placa: String(row[2] ?? ""),
			entrada: String(row[3] ?? ""),
			saida: row[4] == null ? null : String(row[4]),
			situacao: String(row[5] ?? "")
		};
		const o = row ?? {};
		return {
			cliente: String(o.Cliente ?? o.cliente ?? ""),
			modelo: String(o.modelo ?? ""),
			placa: String(o.placa ?? ""),
			entrada: String(o.entrada ?? ""),
			saida: o.saida == null ? null : String(o.saida),
			situacao: String(o.Situacao_Os ?? o.situacao ?? "")
		};
	});
}
function mapPagamentoView(data) {
	return asRows(data).map((row) => {
		if (Array.isArray(row)) return {
			cliente: String(row[0] ?? ""),
			veiculo: String(row[1] ?? ""),
			placa: String(row[2] ?? ""),
			os: Number(row[3] ?? 0),
			tipo: String(row[4] ?? ""),
			valor: Number(row[5] ?? 0),
			data: String(row[6] ?? ""),
			situacao: String(row[7] ?? "")
		};
		const o = row ?? {};
		return {
			cliente: String(o.Cliente ?? ""),
			veiculo: String(o.Veiculo ?? o.veiculo ?? ""),
			placa: String(o.Placa ?? o.placa ?? ""),
			os: Number(o["Código Os"] ?? o.os ?? 0),
			tipo: String(o["Tipo Pagamento"] ?? o.tipo ?? ""),
			valor: Number(o.valor ?? 0),
			data: String(o.data ?? ""),
			situacao: String(o.Situacao_PagamentoOs ?? "")
		};
	});
}
function mapHistorico(data) {
	return asRows(data).map((row) => {
		if (Array.isArray(row)) return {
			veiculo: String(row[0] ?? ""),
			placa: String(row[1] ?? ""),
			os: Number(row[2] ?? 0),
			entrada: String(row[3] ?? ""),
			saida: row[4] == null ? null : String(row[4]),
			servico: String(row[5] ?? ""),
			situacao: String(row[6] ?? "")
		};
		const o = row ?? {};
		return {
			veiculo: String(o["Veículo"] ?? o.veiculo ?? ""),
			placa: String(o.Placa ?? o.placa ?? ""),
			os: Number(o["N° Ordem de Serviço"] ?? 0),
			entrada: String(o.Entrada ?? ""),
			saida: o.Saida == null ? null : String(o.Saida),
			servico: String(o["serviço"] ?? o.servico ?? ""),
			situacao: String(o.SituacaoOs ?? "")
		};
	});
}
var UNIDADE = {
	nome: "APS Detail – Unidade Centro",
	endereco: "Rua das Flores, 123 - Centro",
	cidade: "São Paulo - SP"
};
var KEY = "aps.db.v1";
function fail(message) {
	throw new Error(message);
}
function obj(body) {
	return body && typeof body === "object" ? body : {};
}
function num(v, fallback = NaN) {
	if (typeof v === "number" && Number.isFinite(v)) return v;
	if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
	return fallback;
}
function str(v) {
	return v == null ? "" : String(v);
}
function nestedId(v, key = "codigo") {
	if (typeof v === "number") return v;
	if (v && typeof v === "object" && key in v) return num(v[key]);
	return NaN;
}
function nextCodigo(rows) {
	return rows.reduce((m, r) => Math.max(m, r.codigo), 0) + 1;
}
function seed() {
	const db = {
		pessoas: [
			[
				"Carlos Eduardo Silva",
				1,
				"111.111.111-11",
				"(11) 91111-1111",
				"carlos.silva@apsdetail.com"
			],
			[
				"Mariana Souza Lima",
				1,
				"222.222.222-22",
				"(11) 92222-2222",
				"mariana.lima@apsdetail.com"
			],
			[
				"Rafael Santos Costa",
				1,
				"333.333.333-33",
				"(11) 93333-3333",
				"rafael.costa@apsdetail.com"
			],
			[
				"Juliana Pereira Alves",
				1,
				"444.444.444-44",
				"(11) 94444-4444",
				"juliana.alves@apsdetail.com"
			],
			[
				"Bruno Henrique Rocha",
				2,
				"555.555.555-55",
				"(11) 95555-5555",
				"bruno.rocha@apsdetail.com"
			],
			[
				"Fernanda Oliveira",
				1,
				"666.666.666-66",
				"(11) 96666-6666",
				"fernanda.oliveira@gmail.com"
			],
			[
				"Ricardo Almeida",
				1,
				"777.777.777-77",
				"(11) 97777-7777",
				"ricardo.almeida@hotmail.com"
			],
			[
				"Patricia Gomes Ribeiro",
				1,
				"888.888.888-88",
				"(11) 98888-8888",
				"patricia.ribeiro@outlook.com"
			],
			[
				"Thiago Martins",
				2,
				"999.999.999-99",
				"(11) 99999-9999",
				"thiago.martins@gmail.com"
			],
			[
				"Luciana Ferreira Dias",
				1,
				"123.456.789-00",
				"(11) 90000-0000",
				"luciana.dias@gmail.com"
			]
		].map((p, i) => ({
			codigo: i + 1,
			nome: p[0],
			status: p[1],
			cpf: p[2],
			fone: p[3],
			email: p[4]
		})),
		catClientes: [
			"Bronze",
			"Prata",
			"Ouro",
			"Platina",
			"Diamante",
			"Cliente Novo",
			"Cliente Recorrente",
			"Cliente VIP",
			"Frotista",
			"Parceiro"
		].map((descricao, i) => ({
			codigo: i + 1,
			descricao
		})),
		catVeiculos: [
			"Hatch",
			"Sedan",
			"SUV",
			"Picape",
			"Utilitário",
			"Esportivo",
			"Van",
			"Moto",
			"Conversível",
			"Caminhonete"
		].map((classificacao, i) => ({
			codigo: i + 1,
			classificacao
		})),
		funcionarios: [
			[3500, 1],
			[2800, 2],
			[2500, 3],
			[3200, 4],
			[2200, 5]
		].map(([salario, funcionarioId]) => ({
			salario,
			funcionarioId
		})),
		clientes: [
			[
				"Prefere atendimento pela manhã",
				6,
				1
			],
			[
				"Cliente desde a inauguração",
				7,
				3
			],
			[
				null,
				8,
				2
			],
			[
				"Possui frota de 3 veículos",
				9,
				9
			],
			[
				"Solicita sempre cera de carnaúba",
				10,
				8
			]
		].map(([observacao, clienteId, clienteAvl]) => ({
			observacao,
			clienteId,
			clienteAvl
		})),
		itens: [
			"Pneus",
			"Estepe",
			"Macaco",
			"Triângulo de sinalização",
			"Tapetes",
			"Rádio / Multimídia",
			"Faróis",
			"Lanternas",
			"Retrovisores",
			"Para-choques"
		].map((nomeItem, i) => ({
			codigo: i + 1,
			nomeItem
		})),
		pagamentos: [
			"Dinheiro",
			"Pix",
			"Cartão de Débito",
			"Cartão de Crédito",
			"Boleto",
			"Transferência",
			"Cheque",
			"Vale Combustível",
			"Crédito em Loja",
			"Carnê"
		].map((tipo, i) => ({
			codigo: i + 1,
			tipo
		})),
		servicos: [
			["Lavagem Simples", 40],
			["Lavagem Completa", 80],
			["Polimento Técnico", 350],
			["Cristalização de Pintura", 450],
			["Vitrificação de Pintura", 900],
			["Higienização Interna", 250],
			["Hidratação de Bancos de Couro", 180],
			["Lavagem de Motor", 90],
			["Revitalização de Plásticos", 120],
			["Aplicação de Cera de Carnaúba", 150]
		].map(([tipo, valor], i) => ({
			codigo: i + 1,
			tipo,
			valor
		})),
		veiculos: [
			[
				"ABC1D23",
				"Preto",
				"Volkswagen Gol",
				1,
				1,
				6
			],
			[
				"DEF4G56",
				"Branco",
				"Toyota Corolla",
				1,
				2,
				7
			],
			[
				"GHI7J89",
				"Prata",
				"Jeep Compass",
				1,
				3,
				8
			],
			[
				"JKL0M12",
				"Vermelho",
				"Fiat Toro",
				1,
				4,
				9
			],
			[
				"MNO3P45",
				"Azul",
				"Chevrolet Onix",
				1,
				1,
				10
			],
			[
				"PQR6S78",
				"Cinza",
				"Honda Civic",
				1,
				2,
				6
			],
			[
				"STU9V01",
				"Preto",
				"Hyundai Creta",
				1,
				3,
				7
			],
			[
				"VWX2Y34",
				"Branco",
				"Ford Ranger",
				2,
				10,
				9
			],
			[
				"YZA5B67",
				"Amarelo",
				"Chevrolet Camaro",
				1,
				6,
				8
			],
			[
				"BCD8E90",
				"Prata",
				"Mercedes-Benz Sprinter",
				1,
				7,
				9
			]
		].map(([placa, cor, modelo, status, veiculoCat, veiculoCli]) => ({
			placa,
			cor,
			modelo,
			status,
			veiculoCat,
			veiculoCli
		})),
		checklists: [
			[
				"2026-11-03T08:30:00",
				"ABC1D23",
				1
			],
			[
				"2026-11-03T09:15:00",
				"DEF4G56",
				2
			],
			[
				"2026-11-04T10:00:00",
				"GHI7J89",
				3
			],
			[
				"2026-11-04T14:20:00",
				"JKL0M12",
				1
			],
			[
				"2026-11-05T08:45:00",
				"MNO3P45",
				4
			],
			[
				"2026-11-05T11:30:00",
				"PQR6S78",
				2
			],
			[
				"2026-11-06T09:00:00",
				"STU9V01",
				3
			],
			[
				"2026-11-06T15:10:00",
				"VWX2Y34",
				5
			],
			[
				"2026-11-07T10:40:00",
				"YZA5B67",
				4
			],
			[
				"2026-11-07T13:25:00",
				"BCD8E90",
				1
			]
		].map(([data, veiculoCh, funcionarioCh], i) => ({
			id: i + 1,
			data,
			veiculoCh,
			funcionarioCh
		})),
		ordens: [
			[
				3,
				"2026-11-03T08:45:00",
				"2026-11-03T12:30:00",
				1,
				1
			],
			[
				3,
				"2026-11-03T09:30:00",
				"2026-11-03T17:00:00",
				2,
				2
			],
			[
				3,
				"2026-11-04T10:15:00",
				"2026-11-05T16:00:00",
				3,
				3
			],
			[
				3,
				"2026-11-04T14:30:00",
				"2026-11-04T18:00:00",
				1,
				4
			],
			[
				3,
				"2026-11-05T09:00:00",
				"2026-11-05T11:30:00",
				4,
				5
			],
			[
				2,
				"2026-11-05T11:45:00",
				null,
				2,
				6
			],
			[
				2,
				"2026-11-06T09:15:00",
				null,
				3,
				7
			],
			[
				1,
				"2026-11-06T15:30:00",
				null,
				5,
				8
			],
			[
				1,
				"2026-11-07T10:55:00",
				null,
				4,
				9
			],
			[
				1,
				"2026-11-07T13:40:00",
				null,
				1,
				10
			]
		].map(([status, entrada, saida, funcionarioId, checklistId], i) => ({
			codigo: i + 1,
			status,
			entrada,
			saida,
			funcionarioId,
			checklistId
		})),
		itensChecklist: [
			[
				4,
				1,
				"Pneus em bom estado",
				1,
				1
			],
			[
				1,
				1,
				null,
				2,
				2
			],
			[
				1,
				2,
				"Macaco ausente",
				3,
				3
			],
			[
				1,
				1,
				null,
				4,
				4
			],
			[
				4,
				1,
				"Tapetes originais de borracha",
				5,
				5
			],
			[
				1,
				1,
				"Multimídia funcionando",
				6,
				6
			],
			[
				2,
				2,
				"Farol esquerdo com trinca",
				7,
				7
			],
			[
				2,
				1,
				null,
				8,
				8
			],
			[
				2,
				2,
				"Retrovisor direito com arranhões",
				9,
				9
			],
			[
				2,
				2,
				"Para-choque dianteiro amassado",
				10,
				10
			]
		].map(([qtd, status, obs, checklistCod, itemCod]) => ({
			qtd,
			status,
			obs,
			checklistCod,
			itemCod
		})),
		servicosOs: [
			[
				1,
				1,
				2,
				80
			],
			[
				1,
				2,
				3,
				350
			],
			[
				1,
				3,
				5,
				900
			],
			[
				1,
				4,
				6,
				250
			],
			[
				1,
				5,
				1,
				40
			],
			[
				1,
				6,
				7,
				180
			],
			[
				1,
				7,
				4,
				450
			],
			[
				1,
				8,
				8,
				90
			],
			[
				1,
				9,
				9,
				120
			],
			[
				1,
				10,
				10,
				150
			]
		].map(([qtd, osCod, servicoCod, valorAplicado]) => ({
			qtd,
			osCod,
			servicoCod,
			valorAplicado
		})),
		pagamentosOs: [
			[
				80,
				2,
				1,
				2,
				"2026-11-03T12:30:00"
			],
			[
				350,
				2,
				2,
				4,
				"2026-11-03T17:00:00"
			],
			[
				900,
				2,
				3,
				4,
				"2026-11-05T16:00:00"
			],
			[
				250,
				2,
				4,
				1,
				"2026-11-04T18:00:00"
			],
			[
				40,
				2,
				5,
				3,
				"2026-11-05T11:30:00"
			],
			[
				180,
				1,
				6,
				2,
				"2026-11-05T11:45:00"
			],
			[
				450,
				1,
				7,
				4,
				"2026-11-06T09:15:00"
			],
			[
				90,
				1,
				8,
				1,
				"2026-11-06T15:30:00"
			],
			[
				120,
				1,
				9,
				2,
				"2026-11-07T10:55:00"
			],
			[
				150,
				1,
				10,
				3,
				"2026-11-07T13:40:00"
			]
		].map(([valor, status, osCod, pagamentoCod, data]) => ({
			valor,
			status,
			osCod,
			pagamentoCod,
			data
		}))
	};
	enrich(db);
	return db;
}
function addJob(db, opts) {
	const id = db.checklists.reduce((m, c) => Math.max(m, c.id), 0) + 1;
	db.checklists.push({
		id,
		data: stamp(opts.when),
		veiculoCh: opts.placa,
		funcionarioCh: opts.func
	});
	const codigo = nextCodigo(db.ordens);
	const saida = opts.status === 3 ? stamp(new Date(opts.when.getTime() + 108e5)) : null;
	db.ordens.push({
		codigo,
		status: opts.status,
		entrada: stamp(opts.when),
		saida,
		funcionarioId: opts.func,
		checklistId: id
	});
	const serv = db.servicos.find((s) => s.codigo === opts.servico);
	if (!serv) return;
	db.servicosOs.push({
		qtd: 1,
		osCod: codigo,
		servicoCod: serv.codigo,
		valorAplicado: serv.valor
	});
	db.pagamentosOs.push({
		valor: serv.valor,
		status: opts.pago ? 2 : 1,
		osCod: codigo,
		pagamentoCod: codigo % 4 + 1,
		data: saida ?? stamp(opts.when)
	});
}
function enrich(db) {
	const today = /* @__PURE__ */ new Date();
	const at = (h, m) => new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m, 0);
	addJob(db, {
		placa: "ABC1D23",
		func: 1,
		servico: 2,
		status: 2,
		when: at(8, 0),
		pago: true
	});
	addJob(db, {
		placa: "DEF4G56",
		func: 2,
		servico: 6,
		status: 2,
		when: at(10, 30),
		pago: true
	});
	addJob(db, {
		placa: "GHI7J89",
		func: 3,
		servico: 3,
		status: 1,
		when: at(14, 0),
		pago: false
	});
	addJob(db, {
		placa: "MNO3P45",
		func: 4,
		servico: 5,
		status: 2,
		when: at(16, 0),
		pago: false
	});
	for (let i = 1; i <= 16; i++) {
		const when = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i * 2, 9 + i % 6, 0, 0);
		const ve = db.veiculos[i % db.veiculos.length];
		const serv = db.servicos[i % db.servicos.length];
		addJob(db, {
			placa: ve.placa,
			func: i % 4 + 1,
			servico: serv.codigo,
			status: 3,
			when,
			pago: true
		});
	}
}
function load() {
	if (typeof localStorage === "undefined") return seed();
	const raw = localStorage.getItem(KEY);
	if (!raw) {
		const db = seed();
		localStorage.setItem(KEY, JSON.stringify(db));
		return db;
	}
	try {
		return JSON.parse(raw);
	} catch {
		const db = seed();
		localStorage.setItem(KEY, JSON.stringify(db));
		return db;
	}
}
function save(db) {
	if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(db));
	emit();
}
function resetLocalDb() {
	if (typeof localStorage !== "undefined") localStorage.removeItem(KEY);
	emit();
}
function pessoaJson(db, id) {
	const p = db.pessoas.find((x) => x.codigo === id);
	if (!p) return null;
	return {
		codigo: p.codigo,
		nome: p.nome,
		cpf: p.cpf,
		fone: p.fone,
		status: p.status,
		email: p.email
	};
}
function catCliJson(db, id) {
	const c = db.catClientes.find((x) => x.codigo === id);
	return c ? {
		codigo: c.codigo,
		descricao: c.descricao
	} : null;
}
function clienteJson(db, id) {
	const c = db.clientes.find((x) => x.clienteId === id);
	const p = pessoaJson(db, id);
	if (!c || !p) return null;
	return {
		...p,
		observacao: c.observacao,
		categoriaCliente: catCliJson(db, c.clienteAvl)
	};
}
function funcJson(db, id) {
	const f = db.funcionarios.find((x) => x.funcionarioId === id);
	const p = pessoaJson(db, id);
	if (!f || !p) return null;
	return {
		...p,
		salario: f.salario
	};
}
function veiculoJson(db, placa) {
	const v = db.veiculos.find((x) => x.placa === placa);
	if (!v) return null;
	const cat = db.catVeiculos.find((x) => x.codigo === v.veiculoCat);
	return {
		placa: v.placa,
		modelo: v.modelo,
		cor: v.cor,
		status: v.status,
		categoria: cat ? {
			codigo: cat.codigo,
			classificacao: cat.classificacao
		} : null,
		cliente: clienteJson(db, v.veiculoCli)
	};
}
function checklistJson(db, id) {
	const c = db.checklists.find((x) => x.id === id);
	if (!c) return null;
	return {
		id: c.id,
		data_hora: c.data,
		veiculo: veiculoJson(db, c.veiculoCh),
		funcionario: funcJson(db, c.funcionarioCh)
	};
}
function osJson(db, id) {
	const o = db.ordens.find((x) => x.codigo === id);
	if (!o) return null;
	return {
		codigo: o.codigo,
		entrada: o.entrada,
		saida: o.saida,
		status: o.status,
		funcionario: funcJson(db, o.funcionarioId),
		checklist: checklistJson(db, o.checklistId)
	};
}
function osSituacao(status) {
	if (status === 1) return "Aguardando";
	if (status === 2) return "Em Andamento";
	if (status === 3) return "Finalizada";
	return "Cancelada";
}
function viewOrdens(db) {
	return db.ordens.flatMap((os) => {
		const chk = db.checklists.find((c) => c.id === os.checklistId);
		const ve = chk ? db.veiculos.find((v) => v.placa === chk.veiculoCh) : void 0;
		const cli = ve ? clienteJson(db, ve.veiculoCli) : null;
		if (!chk || !ve || !cli || !db.funcionarios.some((f) => f.funcionarioId === os.funcionarioId)) return [];
		return [[
			cli.nome,
			ve.modelo,
			ve.placa,
			os.entrada,
			os.saida,
			osSituacao(os.status)
		]];
	});
}
function viewPagamentos(db) {
	return db.pagamentosOs.flatMap((p) => {
		const os = db.ordens.find((o) => o.codigo === p.osCod);
		const chk = os ? db.checklists.find((c) => c.id === os.checklistId) : void 0;
		const ve = chk ? db.veiculos.find((v) => v.placa === chk.veiculoCh) : void 0;
		const cli = ve ? clienteJson(db, ve.veiculoCli) : null;
		const tipo = db.pagamentos.find((x) => x.codigo === p.pagamentoCod);
		if (!os || !ve || !cli || !tipo) return [];
		const sit = p.status === 2 ? "Pagamento Concluído" : p.status === 1 ? "Aguardando Pagamento" : "Pagamento Resusado";
		return [[
			cli.nome,
			ve.modelo,
			ve.placa,
			os.codigo,
			tipo.tipo,
			p.valor,
			p.data,
			sit
		]];
	});
}
function viewHistorico(db) {
	return db.servicosOs.flatMap((s) => {
		const os = db.ordens.find((o) => o.codigo === s.osCod);
		const chk = os ? db.checklists.find((c) => c.id === os.checklistId) : void 0;
		const ve = chk ? db.veiculos.find((v) => v.placa === chk.veiculoCh) : void 0;
		const serv = db.servicos.find((x) => x.codigo === s.servicoCod);
		if (!os || !ve || !serv) return [];
		return [[
			ve.modelo,
			ve.placa,
			os.codigo,
			os.entrada,
			os.saida,
			serv.tipo,
			osSituacao(os.status)
		]];
	});
}
function requirePessoa(db, id) {
	return db.pessoas.find((p) => p.codigo === id) ?? fail("Não encontrado");
}
function localCall(method, path, body) {
	const db = load();
	const m = method.toUpperCase();
	const url = path.split("?")[0].replace(/\/$/, "") || "/";
	let dirty = false;
	const touch = () => {
		dirty = true;
	};
	const result = route(db, m, url, body, touch);
	if (dirty) save(db);
	return result;
}
function route(db, m, url, body, touch) {
	const b = obj(body);
	if (url === "/Pessoa/view/clientes" && m === "GET") return db.clientes.flatMap((c) => {
		const p = pessoaJson(db, c.clienteId);
		return p ? [[p.codigo, p.nome]] : [];
	});
	if (url === "/Pessoa" && m === "GET") return db.pessoas.map((p) => pessoaJson(db, p.codigo));
	if (url === "/Pessoa" && m === "POST") {
		const nome = str(b.nome).trim();
		const cpf = str(b.cpf).trim();
		const email = str(b.email).trim();
		const fone = str(b.fone).trim();
		if (!nome || !cpf || !email || !fone) fail("Preencha nome, CPF, telefone e e-mail");
		if (db.pessoas.some((p) => p.cpf === cpf)) fail("CPF JÀ CADASTRADO");
		const codigo = nextCodigo(db.pessoas);
		db.pessoas.push({
			codigo,
			nome,
			cpf,
			fone,
			email,
			status: num(b.status, 1) || 1
		});
		touch();
		return pessoaJson(db, codigo);
	}
	let match = url.match(/^\/Pessoa\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const p = requirePessoa(db, id);
		if (m === "GET") return pessoaJson(db, id);
		if (m === "DELETE") {
			if (db.clientes.some((c) => c.clienteId === id) || db.funcionarios.some((f) => f.funcionarioId === id)) fail("Pessoa vinculada a cliente ou funcionário");
			db.pessoas = db.pessoas.filter((x) => x.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			p.nome = str(b.nome || p.nome);
			p.cpf = str(b.cpf || p.cpf);
			p.fone = str(b.fone || p.fone);
			p.email = str(b.email || p.email);
			p.status = num(b.status, p.status);
			touch();
			return pessoaJson(db, id);
		}
	}
	if (url === "/CategoriaCliente" && m === "GET") return db.catClientes.map((c) => ({ ...c }));
	if (url === "/CategoriaCliente" && m === "POST") {
		const descricao = str(b.descricao).trim();
		if (!descricao) fail("Informe a descrição");
		const codigo = nextCodigo(db.catClientes);
		db.catClientes.push({
			codigo,
			descricao
		});
		touch();
		return {
			codigo,
			descricao
		};
	}
	match = url.match(/^\/CategoriaCliente\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.catClientes.find((c) => c.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return { ...row };
		if (m === "DELETE") {
			if (db.clientes.some((c) => c.clienteAvl === id)) fail("Categoria em uso");
			db.catClientes = db.catClientes.filter((c) => c.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			row.descricao = str(b.descricao || row.descricao);
			touch();
			return { ...row };
		}
	}
	if (url === "/Categoria" && m === "GET") return db.catVeiculos.map((c) => ({ ...c }));
	if (url === "/Categoria" && m === "POST") {
		const classificacao = str(b.classificacao || b.descricao).trim();
		if (!classificacao) fail("Informe a classificação");
		const codigo = nextCodigo(db.catVeiculos);
		db.catVeiculos.push({
			codigo,
			classificacao
		});
		touch();
		return {
			codigo,
			classificacao
		};
	}
	match = url.match(/^\/Categoria\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.catVeiculos.find((c) => c.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return { ...row };
		if (m === "DELETE") {
			if (db.veiculos.some((v) => v.veiculoCat === id)) fail("Categoria em uso");
			db.catVeiculos = db.catVeiculos.filter((c) => c.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			row.classificacao = str(b.classificacao || b.descricao || row.classificacao);
			touch();
			return { ...row };
		}
	}
	if (url === "/Cliente/sp/cadastrar" && m === "POST") {
		const nome = str(b.nome).trim();
		const cpf = str(b.cpf).trim();
		const fone = str(b.fone).trim();
		const email = str(b.email).trim();
		const status = num(b.status, 1);
		const clienteAvl = num(b.clienteAvl);
		const observacao = b.observacao == null || str(b.observacao).trim() === "" ? null : str(b.observacao).slice(0, 100);
		if (!nome || !cpf || !fone || !email) fail("Preencha nome, CPF, telefone e e-mail");
		if (db.pessoas.some((p) => p.cpf === cpf)) fail("CPF JÀ CADASTRADO");
		if (!db.catClientes.some((c) => c.codigo === clienteAvl)) fail("Categoria não cadastrada");
		if (status !== 1 && status !== 2) fail("Status inválido");
		const codigo = nextCodigo(db.pessoas);
		db.pessoas.push({
			codigo,
			nome: nome.slice(0, 50),
			status,
			cpf: cpf.slice(0, 14),
			fone: fone.slice(0, 15),
			email: email.slice(0, 70)
		});
		db.clientes.push({
			clienteId: codigo,
			observacao,
			clienteAvl
		});
		touch();
		return { mensagem: "Cliente cadastrado com sucesso" };
	}
	match = url.match(/^\/Cliente\/fn\/quantidade-os\/(\d+)$/);
	if (match && m === "GET") {
		const clienteId = Number(match[1]);
		const placas = new Set(db.veiculos.filter((v) => v.veiculoCli === clienteId).map((v) => v.placa));
		const checks = new Set(db.checklists.filter((c) => placas.has(c.veiculoCh)).map((c) => c.id));
		return [[clienteId, db.ordens.filter((o) => checks.has(o.checklistId)).length]];
	}
	if (url === "/Cliente" && m === "GET") return db.clientes.map((c) => clienteJson(db, c.clienteId)).filter(Boolean);
	if (url === "/Cliente" && m === "POST") {
		const codigo = num(b.codigo);
		if (!db.pessoas.some((p) => p.codigo === codigo)) fail("Pessoa não cadastrada");
		if (db.clientes.some((c) => c.clienteId === codigo)) fail("Cliente já cadastrado");
		const clienteAvl = nestedId(b.categoriaCliente) || num(b.clienteAvl);
		if (!db.catClientes.some((c) => c.codigo === clienteAvl)) fail("Categoria não cadastrada");
		db.clientes.push({
			clienteId: codigo,
			observacao: b.observacao == null ? null : str(b.observacao),
			clienteAvl
		});
		touch();
		return clienteJson(db, codigo);
	}
	match = url.match(/^\/Cliente\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.clientes.find((c) => c.clienteId === id) ?? fail("Não encontrado");
		const p = requirePessoa(db, id);
		if (m === "GET") return clienteJson(db, id);
		if (m === "DELETE") {
			if (db.veiculos.some((v) => v.veiculoCli === id)) fail("Cliente possui veículos cadastrados");
			db.clientes = db.clientes.filter((c) => c.clienteId !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.nome) p.nome = str(b.nome).slice(0, 50);
			if (b.cpf) p.cpf = str(b.cpf).slice(0, 14);
			if (b.fone) p.fone = str(b.fone).slice(0, 15);
			if (b.email) p.email = str(b.email).slice(0, 70);
			if (b.status != null) p.status = num(b.status, p.status);
			if ("observacao" in b) row.observacao = b.observacao == null ? null : str(b.observacao).slice(0, 100);
			const avl = nestedId(b.categoriaCliente) || num(b.clienteAvl, NaN);
			if (Number.isFinite(avl)) {
				if (!db.catClientes.some((c) => c.codigo === avl)) fail("Categoria não cadastrada");
				row.clienteAvl = avl;
			}
			touch();
			return clienteJson(db, id);
		}
	}
	if (url === "/Funcionario" && m === "GET") return db.funcionarios.map((f) => funcJson(db, f.funcionarioId)).filter(Boolean);
	if (url === "/Funcionario" && m === "POST") {
		const salario = num(b.salario);
		if (!(salario > 0)) fail("Informe um salário válido");
		let codigo = num(b.codigo, NaN);
		if (!Number.isFinite(codigo)) {
			const nome = str(b.nome).trim();
			const cpf = str(b.cpf).trim();
			const email = str(b.email).trim();
			const fone = str(b.fone).trim();
			if (!nome || !cpf || !email || !fone) fail("Preencha os dados da pessoa");
			if (db.pessoas.some((p) => p.cpf === cpf)) fail("CPF JÀ CADASTRADO");
			codigo = nextCodigo(db.pessoas);
			db.pessoas.push({
				codigo,
				nome,
				cpf,
				fone,
				email,
				status: num(b.status, 1) || 1
			});
		} else if (!db.pessoas.some((p) => p.codigo === codigo)) fail("Pessoa não cadastrada");
		if (db.funcionarios.some((f) => f.funcionarioId === codigo)) fail("Funcionário já cadastrado");
		db.funcionarios.push({
			funcionarioId: codigo,
			salario
		});
		touch();
		return funcJson(db, codigo);
	}
	match = url.match(/^\/Funcionario\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.funcionarios.find((f) => f.funcionarioId === id) ?? fail("Não encontrado");
		const p = requirePessoa(db, id);
		if (m === "GET") return funcJson(db, id);
		if (m === "DELETE") {
			if (db.ordens.some((o) => o.funcionarioId === id) || db.checklists.some((c) => c.funcionarioCh === id)) fail("Funcionário possui ordens ou checklists");
			db.funcionarios = db.funcionarios.filter((f) => f.funcionarioId !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.nome) p.nome = str(b.nome);
			if (b.fone) p.fone = str(b.fone);
			if (b.email) p.email = str(b.email);
			if (b.status != null) p.status = num(b.status, p.status);
			if (b.salario != null) row.salario = num(b.salario, row.salario);
			touch();
			return funcJson(db, id);
		}
	}
	if (url === "/Servico" && m === "GET") return db.servicos.map((s) => ({ ...s }));
	if (url === "/Servico" && m === "POST") {
		const tipo = str(b.tipo || b.descricao).trim();
		const valor = num(b.valor);
		if (!tipo || !(valor >= 0)) fail("Informe descrição e valor");
		const codigo = nextCodigo(db.servicos);
		db.servicos.push({
			codigo,
			tipo: tipo.slice(0, 100),
			valor
		});
		touch();
		return {
			codigo,
			tipo,
			valor
		};
	}
	match = url.match(/^\/Servico\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.servicos.find((s) => s.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return { ...row };
		if (m === "DELETE") {
			if (db.servicosOs.some((s) => s.servicoCod === id)) fail("Serviço vinculado a ordens");
			db.servicos = db.servicos.filter((s) => s.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			row.tipo = str(b.tipo || b.descricao || row.tipo);
			row.valor = num(b.valor, row.valor);
			touch();
			return { ...row };
		}
	}
	if (url === "/Item" && m === "GET") return db.itens.map((i) => ({ ...i }));
	if (url === "/Item" && m === "POST") {
		const nomeItem = str(b.nomeItem).trim();
		if (!nomeItem) fail("Informe o item");
		const codigo = nextCodigo(db.itens);
		db.itens.push({
			codigo,
			nomeItem
		});
		touch();
		return {
			codigo,
			nomeItem
		};
	}
	match = url.match(/^\/Item\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.itens.find((i) => i.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return { ...row };
		if (m === "DELETE") {
			if (db.itensChecklist.some((i) => i.itemCod === id)) fail("Item usado em checklist");
			db.itens = db.itens.filter((i) => i.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			row.nomeItem = str(b.nomeItem || row.nomeItem);
			touch();
			return { ...row };
		}
	}
	if (url === "/Pagamento" && m === "GET") return db.pagamentos.map((p) => ({ ...p }));
	if (url === "/Pagamento" && m === "POST") {
		const tipo = str(b.tipo).trim();
		if (!tipo) fail("Informe o tipo");
		const codigo = nextCodigo(db.pagamentos);
		db.pagamentos.push({
			codigo,
			tipo: tipo.slice(0, 20)
		});
		touch();
		return {
			codigo,
			tipo
		};
	}
	match = url.match(/^\/Pagamento\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.pagamentos.find((p) => p.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return { ...row };
		if (m === "DELETE") {
			if (db.pagamentosOs.some((p) => p.pagamentoCod === id)) fail("Forma de pagamento em uso");
			db.pagamentos = db.pagamentos.filter((p) => p.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			row.tipo = str(b.tipo || row.tipo);
			touch();
			return { ...row };
		}
	}
	if (url === "/Veiculo/view/historico" && m === "GET") return viewHistorico(db);
	if (url === "/Veiculo/sp/cadastrar" && m === "POST") {
		const placa = str(b.placa).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
		const cor = str(b.cor).trim();
		const modelo = str(b.modelo).trim();
		const status = num(b.status, 1);
		const veiculoCat = num(b.veiculoCat);
		const veiculoCli = num(b.veiculoCli);
		if (placa.length !== 7) fail("Placa deve ter 7 caracteres");
		if (!cor || !modelo) fail("Informe cor e modelo");
		if (!db.clientes.some((c) => c.clienteId === veiculoCli)) fail("Cliente não cadastrado");
		if (!db.catVeiculos.some((c) => c.codigo === veiculoCat)) fail("Categoria não cadastrada");
		if (db.veiculos.some((v) => v.placa === placa)) fail("Placa já cadastrada");
		if (status !== 1 && status !== 2) fail("Status inválido");
		db.veiculos.push({
			placa,
			cor: cor.slice(0, 20),
			modelo: modelo.slice(0, 40),
			status,
			veiculoCat,
			veiculoCli
		});
		touch();
		return { mensagem: "Veiculo cadastrado com sucesso" };
	}
	if (url === "/Veiculo" && m === "GET") return db.veiculos.map((v) => veiculoJson(db, v.placa)).filter(Boolean);
	if (url === "/Veiculo" && m === "POST") return route(db, "POST", "/Veiculo/sp/cadastrar", {
		placa: str(b.placa).toUpperCase().replace(/[^A-Z0-9]/g, ""),
		cor: b.cor,
		modelo: b.modelo,
		status: b.status ?? 1,
		veiculoCat: nestedId(b.categoria) || num(b.veiculoCat),
		veiculoCli: nestedId(b.cliente) || num(b.veiculoCli)
	}, touch);
	match = url.match(/^\/Veiculo\/([^/]+)$/);
	if (match && match[1] !== "view" && match[1] !== "sp") {
		const placa = decodeURIComponent(match[1]).toUpperCase();
		const row = db.veiculos.find((v) => v.placa === placa) ?? fail("Não encontrado");
		if (m === "GET") return veiculoJson(db, placa);
		if (m === "DELETE") {
			if (db.checklists.some((c) => c.veiculoCh === placa)) fail("Veículo possui checklists");
			db.veiculos = db.veiculos.filter((v) => v.placa !== placa);
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.cor) row.cor = str(b.cor);
			if (b.modelo) row.modelo = str(b.modelo);
			if (b.status != null) row.status = num(b.status, row.status);
			const cat = nestedId(b.categoria) || num(b.veiculoCat, NaN);
			const cli = nestedId(b.cliente) || num(b.veiculoCli, NaN);
			if (Number.isFinite(cat)) row.veiculoCat = cat;
			if (Number.isFinite(cli)) row.veiculoCli = cli;
			touch();
			return veiculoJson(db, placa);
		}
	}
	if (url === "/Checklist/sp/criar" && m === "POST") {
		const placa = str(b.veiculoCh).toUpperCase();
		const func = num(b.funcionarioCh);
		if (!db.veiculos.some((v) => v.placa === placa)) fail("Placa não Cadastrada");
		if (!db.funcionarios.some((f) => f.funcionarioId === func)) fail("Funcionario não Cadastrado");
		const id = db.checklists.reduce((mx, c) => Math.max(mx, c.id), 0) + 1;
		db.checklists.push({
			id,
			data: stamp(/* @__PURE__ */ new Date()),
			veiculoCh: placa,
			funcionarioCh: func
		});
		touch();
		return { mensagem: "Checklist criado com sucesso" };
	}
	if (url === "/Checklist" && m === "GET") return db.checklists.map((c) => checklistJson(db, c.id)).filter(Boolean);
	if (url === "/Checklist" && m === "POST") return route(db, "POST", "/Checklist/sp/criar", {
		veiculoCh: str(nestedId(b.veiculo, "placa") || (obj(b.veiculo).placa ?? b.veiculoCh)).toUpperCase(),
		funcionarioCh: nestedId(b.funcionario) || num(b.funcionarioCh)
	}, touch);
	match = url.match(/^\/Checklist\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.checklists.find((c) => c.id === id) ?? fail("Não encontrado");
		if (m === "GET") return checklistJson(db, id);
		if (m === "DELETE") {
			if (db.ordens.some((o) => o.checklistId === id)) fail("Checklist vinculado a uma OS");
			db.checklists = db.checklists.filter((c) => c.id !== id);
			db.itensChecklist = db.itensChecklist.filter((i) => i.checklistCod !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.data_hora || b.data) row.data = str(b.data_hora || b.data);
			touch();
			return checklistJson(db, id);
		}
	}
	if (url === "/OrdemServico/view/detalhadas" && m === "GET") return viewOrdens(db);
	match = url.match(/^\/OrdemServico\/sp\/finalizar\/(\d+)$/);
	if (match && m === "PUT") {
		const id = Number(match[1]);
		const row = db.ordens.find((o) => o.codigo === id);
		if (!row) fail("Não encontrado");
		row.status = 3;
		if (!row.saida) {
			const now = /* @__PURE__ */ new Date();
			const entrada = new Date(row.entrada);
			row.saida = stamp(now >= entrada ? now : entrada);
		}
		touch();
		return [[
			row.codigo,
			row.status,
			row.entrada,
			row.saida,
			row.funcionarioId,
			row.checklistId
		]];
	}
	match = url.match(/^\/OrdemServico\/fn\/(?:total|calc-total)\/(\d+)$/);
	if (match && m === "GET") {
		const id = Number(match[1]);
		const lines = db.servicosOs.filter((s) => s.osCod === id);
		const calc = url.includes("calc-total");
		return [[id, lines.reduce((sum, line) => {
			if (calc) return sum + line.qtd * line.valorAplicado;
			return sum + (db.servicos.find((s) => s.codigo === line.servicoCod)?.valor ?? 0);
		}, 0)]];
	}
	if (url === "/OrdemServico" && m === "GET") return db.ordens.map((o) => osJson(db, o.codigo)).filter(Boolean);
	if (url === "/OrdemServico" && m === "POST") {
		const funcId = nestedId(b.funcionario) || num(b.funcionarioId);
		const chkId = nestedId(b.checklist, "id") || num(b.checklistId);
		if (!db.funcionarios.some((f) => f.funcionarioId === funcId)) fail("Funcionário não cadastrado");
		if (!db.checklists.some((c) => c.id === chkId)) fail("Checklist não cadastrado");
		if (db.ordens.some((o) => o.checklistId === chkId)) fail("Este checklist já possui uma OS");
		let status = num(b.status, 1);
		if (![
			1,
			2,
			3
		].includes(status)) status = 1;
		const entrada = str(b.entrada) || stamp(/* @__PURE__ */ new Date());
		let saida = b.saida ? str(b.saida) : null;
		if (status === 3 && !saida) saida = stamp(/* @__PURE__ */ new Date());
		const codigo = nextCodigo(db.ordens);
		db.ordens.push({
			codigo,
			status,
			entrada,
			saida,
			funcionarioId: funcId,
			checklistId: chkId
		});
		touch();
		return osJson(db, codigo);
	}
	match = url.match(/^\/OrdemServico\/(\d+)$/);
	if (match) {
		const id = Number(match[1]);
		const row = db.ordens.find((o) => o.codigo === id) ?? fail("Não encontrado");
		if (m === "GET") return osJson(db, id);
		if (m === "DELETE") {
			if (db.servicosOs.some((s) => s.osCod === id) || db.pagamentosOs.some((p) => p.osCod === id)) fail("OS possui serviços ou pagamentos");
			db.ordens = db.ordens.filter((o) => o.codigo !== id);
			touch();
			return null;
		}
		if (m === "PUT") {
			const status = b.status != null ? num(b.status, row.status) : row.status;
			if (row.status === 3 && status !== 3) fail("Uma OS finalizada não pode ser reaberta.");
			row.status = status;
			if (b.entrada) row.entrada = str(b.entrada);
			if ("saida" in b) row.saida = b.saida ? str(b.saida) : null;
			if (row.status === 3 && !row.saida) row.saida = stamp(/* @__PURE__ */ new Date());
			const funcId = nestedId(b.funcionario) || num(b.funcionarioId, NaN);
			if (Number.isFinite(funcId)) row.funcionarioId = funcId;
			touch();
			return osJson(db, id);
		}
	}
	if (url === "/ServicosOs" && m === "GET") return db.servicosOs.map((s) => {
		const serv = db.servicos.find((x) => x.codigo === s.servicoCod);
		const os = db.ordens.find((o) => o.codigo === s.osCod);
		return {
			qtd: s.qtd,
			valorPraticado: s.valorAplicado,
			servico: serv ? { ...serv } : null,
			ordemServico: os ? {
				codigo: os.codigo,
				entrada: os.entrada,
				saida: os.saida,
				status: os.status
			} : null
		};
	});
	if (url === "/ServicosOs" && m === "POST") {
		const servicoCod = nestedId(b.servico) || num(b.servicoCod);
		const osCod = nestedId(b.ordemServico) || num(b.osCod);
		const qtd = num(b.qtd, 1);
		const serv = db.servicos.find((s) => s.codigo === servicoCod) ?? fail("Serviço não cadastrado");
		if (!db.ordens.some((o) => o.codigo === osCod)) fail("OS não cadastrada");
		if (db.servicosOs.some((s) => s.osCod === osCod && s.servicoCod === servicoCod)) fail("Serviço já lançado nesta OS");
		if (!(qtd > 0)) fail("Quantidade inválida");
		const valor = num(b.valorPraticado ?? b.valorAplicado, serv.valor);
		db.servicosOs.push({
			qtd,
			osCod,
			servicoCod,
			valorAplicado: valor
		});
		touch();
		return {
			qtd,
			valorPraticado: valor,
			servico: { ...serv },
			ordemServico: { codigo: osCod }
		};
	}
	match = url.match(/^\/ServicosOs\/(\d+)\/(\d+)$/);
	if (match) {
		const servicoCod = Number(match[1]);
		const osCod = Number(match[2]);
		const row = db.servicosOs.find((s) => s.servicoCod === servicoCod && s.osCod === osCod) ?? fail("Não encontrado");
		if (m === "GET") return {
			qtd: row.qtd,
			valorPraticado: row.valorAplicado,
			servico: { codigo: servicoCod },
			ordemServico: { codigo: osCod }
		};
		if (m === "DELETE") {
			db.servicosOs = db.servicosOs.filter((s) => !(s.servicoCod === servicoCod && s.osCod === osCod));
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.qtd != null) row.qtd = num(b.qtd, row.qtd);
			if (b.valorPraticado != null || b.valorAplicado != null) row.valorAplicado = num(b.valorPraticado ?? b.valorAplicado, row.valorAplicado);
			touch();
			return {
				qtd: row.qtd,
				valorPraticado: row.valorAplicado
			};
		}
	}
	if (url === "/PagamentoOs/view/detalhados" && m === "GET") return viewPagamentos(db);
	match = url.match(/^\/PagamentoOs\/fn\/total-pago\/(\d+)$/);
	if (match && m === "GET") {
		const id = Number(match[1]);
		return [[id, db.pagamentosOs.filter((p) => p.osCod === id && p.status === 2).reduce((s, p) => s + p.valor, 0)]];
	}
	if (url === "/PagamentoOs" && m === "GET") return db.pagamentosOs.map((p) => {
		const pag = db.pagamentos.find((x) => x.codigo === p.pagamentoCod);
		return {
			status: p.status,
			valor: p.valor,
			data: p.data,
			ordemServico: { codigo: p.osCod },
			pagamento: pag ? { ...pag } : null
		};
	});
	if (url === "/PagamentoOs" && m === "POST") {
		const osCod = nestedId(b.ordemServico) || num(b.osCod);
		const pagamentoCod = nestedId(b.pagamento) || num(b.pagamentoCod);
		const valor = num(b.valor);
		const status = num(b.status, 1);
		if (!(valor > 0)) fail("O valor do pagamento deve ser maior que zero.");
		if (!db.ordens.some((o) => o.codigo === osCod)) fail("OS não cadastrada");
		if (!db.pagamentos.some((p) => p.codigo === pagamentoCod)) fail("Forma de pagamento não cadastrada");
		if (db.pagamentosOs.some((p) => p.osCod === osCod && p.pagamentoCod === pagamentoCod)) fail("Pagamento já lançado");
		const data = str(b.data) || stamp(/* @__PURE__ */ new Date());
		db.pagamentosOs.push({
			valor,
			status,
			osCod,
			pagamentoCod,
			data
		});
		touch();
		return {
			valor,
			status,
			data,
			ordemServico: { codigo: osCod },
			pagamento: db.pagamentos.find((p) => p.codigo === pagamentoCod)
		};
	}
	match = url.match(/^\/PagamentoOs\/(\d+)\/(\d+)$/);
	if (match) {
		const osCod = Number(match[1]);
		const pagamentoCod = Number(match[2]);
		const row = db.pagamentosOs.find((p) => p.osCod === osCod && p.pagamentoCod === pagamentoCod) ?? fail("Não encontrado");
		if (m === "GET") return {
			...row,
			ordemServico: { codigo: osCod },
			pagamento: { codigo: pagamentoCod }
		};
		if (m === "DELETE") {
			db.pagamentosOs = db.pagamentosOs.filter((p) => !(p.osCod === osCod && p.pagamentoCod === pagamentoCod));
			touch();
			return null;
		}
		if (m === "PUT") {
			const valor = b.valor != null ? num(b.valor, row.valor) : row.valor;
			if (!(valor > 0)) fail("O valor do pagamento deve ser maior que zero.");
			row.valor = valor;
			if (b.status != null) row.status = num(b.status, row.status);
			if (b.data) row.data = str(b.data);
			touch();
			return { ...row };
		}
	}
	if (url === "/ItensChecklist" && m === "GET") return db.itensChecklist.map((row) => {
		const item = db.itens.find((i) => i.codigo === row.itemCod);
		return {
			qtd: row.qtd,
			status: row.status,
			observacao: row.obs,
			checklist: { id: row.checklistCod },
			item: item ? { ...item } : null
		};
	});
	if (url === "/ItensChecklist" && m === "POST") {
		const itemCod = nestedId(b.item) || num(b.itemCod);
		const checklistCod = nestedId(b.checklist, "id") || num(b.checklistCod);
		const qtd = num(b.qtd, 1);
		const status = num(b.status, 1);
		if (!db.itens.some((i) => i.codigo === itemCod)) fail("Item não cadastrado");
		if (!db.checklists.some((c) => c.id === checklistCod)) fail("Checklist não cadastrado");
		if (!(qtd > 0)) fail("Quantidade inválida");
		if (db.itensChecklist.some((i) => i.itemCod === itemCod && i.checklistCod === checklistCod)) fail("Item já lançado");
		const obs = b.observacao == null && b.obs == null ? null : str(b.observacao ?? b.obs).slice(0, 100);
		db.itensChecklist.push({
			qtd,
			status,
			obs,
			checklistCod,
			itemCod
		});
		touch();
		return {
			qtd,
			status,
			observacao: obs,
			checklist: { id: checklistCod },
			item: db.itens.find((i) => i.codigo === itemCod)
		};
	}
	match = url.match(/^\/ItensChecklist\/(\d+)\/(\d+)$/);
	if (match) {
		const itemCod = Number(match[1]);
		const checklistCod = Number(match[2]);
		const row = db.itensChecklist.find((i) => i.itemCod === itemCod && i.checklistCod === checklistCod) ?? fail("Não encontrado");
		if (m === "GET") return {
			qtd: row.qtd,
			status: row.status,
			observacao: row.obs,
			checklist: { id: checklistCod },
			item: { codigo: itemCod }
		};
		if (m === "DELETE") {
			db.itensChecklist = db.itensChecklist.filter((i) => !(i.itemCod === itemCod && i.checklistCod === checklistCod));
			touch();
			return null;
		}
		if (m === "PUT") {
			if (b.qtd != null) row.qtd = num(b.qtd, row.qtd);
			if (b.status != null) row.status = num(b.status, row.status);
			if ("observacao" in b || "obs" in b) row.obs = str(b.observacao ?? b.obs);
			touch();
			return {
				qtd: row.qtd,
				status: row.status,
				observacao: row.obs
			};
		}
	}
	fail(`Rota não mapeada: ${m} ${url}`);
}
var BASE_KEY = "aps.apiBase";
function getApiBase() {
	if (typeof window === "undefined") return "";
	return localStorage.getItem(BASE_KEY)?.trim() ?? "";
}
function setApiBase(url) {
	if (typeof window === "undefined") return;
	const clean = url.trim().replace(/\/$/, "");
	if (!clean) localStorage.removeItem(BASE_KEY);
	else localStorage.setItem(BASE_KEY, clean);
	emit();
}
async function api(method, path, body) {
	const base = getApiBase();
	if (!base) return localCall(method, path, body);
	let res;
	try {
		res = await fetch(`${base}${path}`, {
			method,
			headers: {
				Accept: "application/json",
				...body !== void 0 ? { "Content-Type": "application/json" } : {}
			},
			body: body !== void 0 ? JSON.stringify(body) : void 0
		});
	} catch {
		throw new Error("Não foi possível alcançar a API. Confira o endereço e o CORS do Spring.");
	}
	if (res.status === 204) return null;
	const text = await res.text();
	let data = null;
	if (text) try {
		data = JSON.parse(text);
	} catch {
		data = text;
	}
	if (!res.ok) {
		const erro = data && typeof data === "object" && "erro" in data ? String(data.erro) : `Falha ${res.status} em ${method} ${path}`;
		throw new Error(erro);
	}
	return data;
}
//#endregion
export { stamp as C, when as E, shortDay as S, vehicleArt as T, payText as _, brl as a, serviceArt as b, firstName as c, mapHistorico as d, mapOsView as f, parseWhen as g, osTone as h, blurb as i, getApiBase as l, osText as m, agendaText as n, clock as o, mapPagamentoView as p, api as r, duration as s, UNIDADE as t, initials as u, resetLocalDb as v, subscribe as w, setApiBase as x, sameDay as y };
