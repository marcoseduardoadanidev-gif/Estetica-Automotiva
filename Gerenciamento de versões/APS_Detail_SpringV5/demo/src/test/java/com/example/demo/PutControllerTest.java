package com.example.demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

/** Testes dos endpoints PUT (alteracao). */
class PutControllerTest extends BaseApiTest {

    private void postar(String url, String json) throws Exception {
        mockMvc.perform(post(url).contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated());
    }

    // ---------- entidades simples ----------

    @Test
    void deveAtualizarServico() throws Exception {
        mockMvc.perform(put("/Servico/{id}", servicoId).contentType(MediaType.APPLICATION_JSON)
                .content("{\"tipo\":\"Polimento\",\"valor\":150.00}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.tipo").value("Polimento"));
    }

    @Test
    void deveAtualizarItem() throws Exception {
        mockMvc.perform(put("/Item/{id}", itemId).contentType(MediaType.APPLICATION_JSON)
                .content("{\"nomeItem\":\"Estepe\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nomeItem").value("Estepe"));
    }

    @Test
    void deveAtualizarPagamento() throws Exception {
        mockMvc.perform(put("/Pagamento/{id}", pagamentoId).contentType(MediaType.APPLICATION_JSON)
                .content("{\"tipo\":\"Cartao\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.tipo").value("Cartao"));
    }

    @Test
    void deveAtualizarVeiculoPelaPlaca() throws Exception {
        String json = """
            {
              "placa": "ABC1D23", "modelo": "Uno", "cor": "Branco", "status": 1,
              "categoria": { "codigo": %d },
              "cliente":   { "codigo": %d }
            }
            """.formatted(categoriaVeiculoId, clienteId);
        mockMvc.perform(put("/Veiculo/{placa}", "ABC1D23").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.modelo").value("Uno"));
    }

    @Test
    void deveAtualizarPessoaDeUmFuncionario() throws Exception {
        String json = """
            { "nome": "Novo Nome", "cpf": "111.111.111-11",
              "fone": "(11) 90000-0001", "status": 1, "email": "novo@teste.com" }
            """;
        mockMvc.perform(put("/Pessoa/{id}", funcionarioId).contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Novo Nome"));
    }

    @Test
    void deveRetornar404AoAtualizarInexistente() throws Exception {
        mockMvc.perform(put("/Servico/{id}", 999999).contentType(MediaType.APPLICATION_JSON)
                .content("{\"tipo\":\"X\",\"valor\":1.00}"))
                .andExpect(status().isNotFound());
        mockMvc.perform(put("/Item/{id}", 999999).contentType(MediaType.APPLICATION_JSON)
                .content("{\"nomeItem\":\"X\"}"))
                .andExpect(status().isNotFound());
    }

    // ---------- tabelas associativas (chave composta) ----------

    @Test
    void deveAtualizarPagamentoOs() throws Exception {
        postar("/PagamentoOs", """
            { "ordemServico": {"codigo": %d}, "pagamento": {"codigo": %d},
              "valor": 150.00, "status": 1, "data": "2026-11-22T10:00:00" }
            """.formatted(ordemServicoId, pagamentoId));

        mockMvc.perform(put("/PagamentoOs/{os}/{pag}", ordemServicoId, pagamentoId)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"valor\":200.00,\"status\":2,\"data\":\"2026-11-23T09:00:00\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value(2));
    }

    @Test
    void deveAtualizarServicosOs() throws Exception {
        postar("/ServicosOs", """
            { "servico": {"codigo": %d}, "ordemServico": {"codigo": %d},
              "qtd": 2, "valorPraticado": 80.00 }
            """.formatted(servicoId, ordemServicoId));

        mockMvc.perform(put("/ServicosOs/{servico}/{os}", servicoId, ordemServicoId)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"qtd\":5,\"valorPraticado\":99.90}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.qtd").value(5));
    }

    @Test
    void deveAtualizarItensChecklist() throws Exception {
        postar("/ItensChecklist", """
            { "item": {"codigo": %d}, "checklist": {"id": %d},
              "status": 1, "observacao": "Em bom estado", "qtd": 1 }
            """.formatted(itemId, checklistId));

        mockMvc.perform(put("/ItensChecklist/{item}/{checklist}", itemId, checklistId)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":2,\"observacao\":\"Trocar\",\"qtd\":3}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.observacao").value("Trocar"));
    }

    @Test
    void deveRetornar404AoAtualizarRelacaoInexistente() throws Exception {
        mockMvc.perform(put("/PagamentoOs/{os}/{pag}", 999999, 999999)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"valor\":1.00,\"status\":1,\"data\":\"2026-11-23T09:00:00\"}"))
                .andExpect(status().isNotFound());
    }
}
