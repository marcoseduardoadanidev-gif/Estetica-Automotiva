package com.example.demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

class ItensChecklistControllerTest extends BaseApiTest {

    private String json() {
        return """
            {
              "item":      { "codigo": %d },
              "checklist": { "id": %d },
              "status": 1,
              "observacao": "Em bom estado",
              "qtd": 1
            }
            """.formatted(itemId, checklistId);
    }

    private void cadastrar() throws Exception {
        mockMvc.perform(post("/ItensChecklist").contentType(MediaType.APPLICATION_JSON).content(json()))
                .andExpect(status().isCreated());
    }

    @Test
    void deveCadastrarRelacao() throws Exception {
        cadastrar();
    }

    @Test
    void deveListarRelacoes() throws Exception {
        cadastrar();
        mockMvc.perform(get("/ItensChecklist")).andExpect(status().isOk());
    }

    @Test
    void deveBuscarRelacaoPorChaveComposta() throws Exception {
        cadastrar();
        mockMvc.perform(get("/ItensChecklist/{item}/{checklist}", itemId, checklistId))
                .andExpect(status().isOk());
    }

    @Test
    void deveRetornar404AoBuscarRelacaoInexistente() throws Exception {
        mockMvc.perform(get("/ItensChecklist/{item}/{checklist}", 999999, 999999))
                .andExpect(status().isNotFound());
    }

    @Test
    void deveDeletarRelacaoEDepoisRetornar404() throws Exception {
        cadastrar();
        mockMvc.perform(delete("/ItensChecklist/{item}/{checklist}", itemId, checklistId))
                .andExpect(status().isNoContent());
        mockMvc.perform(delete("/ItensChecklist/{item}/{checklist}", itemId, checklistId))
                .andExpect(status().isNotFound());
    }
}
