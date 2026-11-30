export type Pessoa = {
  codigo: number;
  nome: string;
  cpf: string;
  fone: string;
  status: number;
  email: string;
};

export type CategoriaCliente = { codigo: number; descricao: string };
export type CategoriaVeiculo = { codigo: number; classificacao: string };
export type Item = { codigo: number; nomeItem: string };
export type Pagamento = { codigo: number; tipo: string };
export type Servico = { codigo: number; tipo: string; valor: number };

export type Cliente = Pessoa & {
  observacao: string | null;
  categoriaCliente: CategoriaCliente | null;
};

export type Funcionario = Pessoa & { salario: number; cargo?: "FUNCIONARIO" | "ADMINISTRADOR" | string };

export type Veiculo = {
  placa: string;
  modelo: string;
  cor: string;
  status: number;
  categoria: CategoriaVeiculo | null;
  cliente: Cliente | null;
};

export type Checklist = {
  id: number;
  data_hora: string;
  veiculo: Veiculo | null;
  funcionario: Funcionario | null;
};

export type OrdemServico = {
  codigo: number;
  entrada: string;
  saida: string | null;
  status: number;
  funcionario: Funcionario | null;
  checklist: Checklist | null;
};

export type ServicoOs = {
  qtd: number;
  valorPraticado: number;
  servico: Servico | null;
  ordemServico: { codigo: number; entrada: string; saida: string | null; status: number } | null;
};

export type PagamentoOs = {
  status: number;
  valor: number;
  data: string;
  ordemServico: { codigo: number } | null;
  pagamento: Pagamento | null;
};

export type ItemChecklist = {
  qtd: number;
  status: number;
  observacao: string | null;
  checklist: { id: number } | null;
  item: Item | null;
};

export type SessionUser = {
  codigo: number;
  nome: string;
  email: string;
  role: "cliente" | "funcionario" | "administrador";
};

export type OsView = {
  cliente: string;
  modelo: string;
  placa: string;
  entrada: string;
  saida: string | null;
  situacao: string;
};

export type PagamentoView = {
  cliente: string;
  veiculo: string;
  placa: string;
  os: number;
  tipo: string;
  valor: number;
  data: string;
  situacao: string;
};

export type HistoricoView = {
  veiculo: string;
  placa: string;
  os: number;
  entrada: string;
  saida: string | null;
  servico: string;
  situacao: string;
};
