package com.example.demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

class PagamentoOsControllerTest extends BaseApiTest {

    private String json() {
        return """
            {
              "ordemServico": { "codigo": %d },
              "pagamento":    { "codigo": %d },
              "valor": 150.00,
              "status": 1,
              "data": "2026-11-22T10:00:00"
            }
            """.formatted(ordemServicoId, pagamentoId);
    }

    private void cadastrar() throws Exception {
        mockMvc.perform(post("/PagamentoOs").contentType(MediaType.APPLICATION_JSON).content(json()))
                .andExpect(status().isCreated());
    }

    @Test
    void deveCadastrarRelacao() throws Exception {
        cadastrar();
    }

    @Test
    void deveListarRelacoes() throws Exception {
        cadastrar();
        mockMvc.perform(get("/PagamentoOs")).andExpect(status().isOk());
    }

    @Test
    void deveBuscarRelacaoPorChaveComposta() throws Exception {
        cadastrar();
        mockMvc.perform(get("/PagamentoOs/{os}/{pag}", ordemServicoId, pagamentoId))
                .andExpect(status().isOk());
    }

    @Test
    void deveRetornar404AoBuscarRelacaoInexistente() throws Exception {
        mockMvc.perform(get("/PagamentoOs/{os}/{pag}", 999999, 999999))
                .andExpect(status().isNotFound());
    }

    @Test
    void deveDeletarRelacaoEDepoisRetornar404() throws Exception {
        cadastrar();
        mockMvc.perform(delete("/PagamentoOs/{os}/{pag}", ordemServicoId, pagamentoId))
                .andExpect(status().isNoContent());
        mockMvc.perform(delete("/PagamentoOs/{os}/{pag}", ordemServicoId, pagamentoId))
                .andExpect(status().isNotFound());
    }
}
