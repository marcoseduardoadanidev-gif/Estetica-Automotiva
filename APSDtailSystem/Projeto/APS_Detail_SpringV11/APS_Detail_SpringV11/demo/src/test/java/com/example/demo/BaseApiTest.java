package com.example.demo;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import com.example.demo.Model.CategoriaClienteEntity;
import com.example.demo.Model.CategoriaEntity;
import com.example.demo.Model.ChecklistEntity;
import com.example.demo.Model.ClienteEntity;
import com.example.demo.Model.FuncionarioEntity;
import com.example.demo.Model.ItemEntity;
import com.example.demo.Model.OrdemDeServicoEntity;
import com.example.demo.Model.PagamentoEntity;
import com.example.demo.Model.ServicoEntity;
import com.example.demo.Model.VeiculoEntity;

import jakarta.persistence.EntityManager;

/**
 * Base dos testes de API: sobe o contexto com o perfil "test" (H2) e cria os
 * dados de apoio. Cada teste roda dentro de uma transacao que sofre rollback,
 * entao um teste nao interfere no outro.
 */
@SpringBootTest
@ActiveProfiles("test")
@Transactional
abstract class BaseApiTest {

    @Autowired
    private WebApplicationContext wac;

    @Autowired
    private EntityManager em;

    protected MockMvc mockMvc;

    protected Long ordemServicoId;
    protected Long pagamentoId;
    protected Long servicoId;
    protected Long itemId;
    protected Long checklistId;
    protected Long categoriaVeiculoId;
    protected Long clienteId;
    protected Long funcionarioId;

    @BeforeEach
    void prepararDados() {
        mockMvc = MockMvcBuilders.webAppContextSetup(wac).build();

        FuncionarioEntity func = new FuncionarioEntity();
        func.setNome("Funcionario Teste");
        func.setCpf("901.000.000-01");
        func.setFone("(11) 90000-0001");
        func.setStatus(1);
        func.setEmail("func@teste.com");
        func.setSalario(2500.0);
        em.persist(func);

        CategoriaClienteEntity catCliente = new CategoriaClienteEntity();
        catCliente.setDescricao("Bronze");
        em.persist(catCliente);

        ClienteEntity cliente = new ClienteEntity();
        cliente.setNome("Cliente Teste");
        cliente.setCpf("902.000.000-02");
        cliente.setFone("(11) 90000-0002");
        cliente.setStatus(1);
        cliente.setEmail("cliente@teste.com");
        cliente.setCategoriaCliente(catCliente);
        em.persist(cliente);

        CategoriaEntity catVeiculo = new CategoriaEntity();
        catVeiculo.setClassificacao("Hatch");
        em.persist(catVeiculo);

        VeiculoEntity veiculo = new VeiculoEntity();
        veiculo.setPlaca("TST1A23");
        veiculo.setModelo("Gol");
        veiculo.setCor("Preto");
        veiculo.setStatus(1);
        veiculo.setCategoria(catVeiculo);
        veiculo.setCliente(cliente);
        em.persist(veiculo);

        ChecklistEntity checklist = new ChecklistEntity();
        checklist.setData_hora(LocalDateTime.now());
        checklist.setVeiculo(veiculo);
        checklist.setFuncionario(func);
        em.persist(checklist);

        OrdemDeServicoEntity os = new OrdemDeServicoEntity();
        os.setEntrada(LocalDateTime.now());
        os.setStatus(1);
        os.setFuncionario(func);
        os.setChecklist(checklist);
        em.persist(os);

        PagamentoEntity pagamento = new PagamentoEntity();
        pagamento.setTipo("PIX");
        em.persist(pagamento);

        ServicoEntity servico = new ServicoEntity();
        servico.setTipo("Lavagem completa");
        servico.setValor(new BigDecimal("80.00"));
        em.persist(servico);

        ItemEntity item = new ItemEntity();
        item.setNomeItem("Pneu");
        em.persist(item);

        em.flush();

        ordemServicoId = os.getCodigo();
        pagamentoId = pagamento.getCodigo();
        servicoId = servico.getCodigo();
        itemId = item.getCodigo();
        checklistId = checklist.getId();
        categoriaVeiculoId = catVeiculo.getCodigo();
        clienteId = cliente.getCodigo();
        funcionarioId = func.getCodigo();
    }
}
