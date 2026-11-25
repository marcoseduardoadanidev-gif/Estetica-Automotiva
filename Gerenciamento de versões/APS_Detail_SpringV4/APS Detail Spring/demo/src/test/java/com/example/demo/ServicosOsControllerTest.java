package com.example.demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

class ServicosOsControllerTest extends BaseApiTest {

    private String json() {
        return """
            {
              "servico":      { "codigo": %d },
              "ordemServico": { "codigo": %d },
              "qtd": 2,
              "valorPraticado": 80.00
            }
            """.formatted(servicoId, ordemServicoId);
    }

    private void cadastrar() throws Exception {
        mockMvc.perform(post("/ServicosOs").contentType(MediaType.APPLICATION_JSON).content(json()))
                .andExpect(status().isCreated());
    }

    @Test
    void deveCadastrarRelacao() throws Exception {
        cadastrar();
    }

    @Test
    void deveListarRelacoes() throws Exception {
        cadastrar();
        mockMvc.perform(get("/ServicosOs")).andExpect(status().isOk());
    }

    @Test
    void deveBuscarRelacaoPorChaveComposta() throws Exception {
        cadastrar();
        mockMvc.perform(get("/ServicosOs/{servico}/{os}", servicoId, ordemServicoId))
                .andExpect(status().isOk());
    }

    @Test
    void deveRetornar404AoBuscarRelacaoInexistente() throws Exception {
        mockMvc.perform(get("/ServicosOs/{servico}/{os}", 999999, 999999))
                .andExpect(status().isNotFound());
    }

    @Test
    void deveDeletarRelacaoEDepoisRetornar404() throws Exception {
        cadastrar();
        mockMvc.perform(delete("/ServicosOs/{servico}/{os}", servicoId, ordemServicoId))
                .andExpect(status().isNoContent());
        mockMvc.perform(delete("/ServicosOs/{servico}/{os}", servicoId, ordemServicoId))
                .andExpect(status().isNotFound());
    }
}
