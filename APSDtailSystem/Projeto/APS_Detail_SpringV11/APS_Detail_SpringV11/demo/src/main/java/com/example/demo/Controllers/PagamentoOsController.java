package com.example.demo.Controllers;

import org.springframework.web.bind.annotation.PutMapping;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.ChavesCompostas.PagamentosOrdemServicoId;
import com.example.demo.Model.PagamentosOrdemServico;
import com.example.demo.Services.PagamentoOsService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/PagamentoOs")
public class PagamentoOsController {

    private final PagamentoOsService pagamentoOsService;

    // consultar relacao de pagamentos
    @GetMapping
    public List<PagamentosOrdemServico> listarRelacoesPagamentos() {
        return pagamentoOsService.listarRelacaoPagamentos();
    }

    // consultar uma relacao especifica (chave composta: ordemServico + pagamento)
    @GetMapping("/{ordemServico}/{pagamento}")
    public ResponseEntity<PagamentosOrdemServico> buscarRelacaoPagamento(
            @PathVariable("ordemServico") Long ordemServico,
            @PathVariable("pagamento") Long pagamento) {
        return pagamentoOsService
                .listarRelacaoPorId(new PagamentosOrdemServicoId(ordemServico, pagamento))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // cadastrar uma nova relacao de pagamentos
    @PostMapping
    public ResponseEntity<PagamentosOrdemServico> cadastrarRelacaoPagamento(
            @RequestBody PagamentosOrdemServico relacao) {
        PagamentosOrdemServico novaRelacaoPagamento = pagamentoOsService.inserirNovaRelacaoPagamentos(relacao);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaRelacaoPagamento);
    }

    // deletar uma relacao
    @DeleteMapping("/{ordemServico}/{pagamento}")
    public ResponseEntity<Void> deletarRelacaoPagamento(
            @PathVariable("ordemServico") Long ordemServico,
            @PathVariable("pagamento") Long pagamento) {
        if (pagamentoOsService.deletarRelacaoPagamento(new PagamentosOrdemServicoId(ordemServico, pagamento))) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Atualizar (PUT): a chave composta vem do caminho e nao muda
    @PutMapping("/{ordemServico}/{pagamento}")
    public ResponseEntity<PagamentosOrdemServico> atualizar(
            @PathVariable("ordemServico") Long ordemServico,
            @PathVariable("pagamento") Long pagamento,
            @RequestBody PagamentosOrdemServico dados) {
        return pagamentoOsService.atualizar(new PagamentosOrdemServicoId(ordemServico, pagamento), dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ---------------------------- VIEW ----------------------------
    @GetMapping("/view/detalhados")
    public List<Object[]> viewPagamentosDetalhados() {
        return pagamentoOsService.listarViewPagamentosDetalhados();
    }

    // -------------------------- FUNCTION --------------------------
    @GetMapping("/fn/total-pago/{osCod}")
    public List<Object[]> fcTotalPagoOs(@PathVariable("osCod") Integer osCod) {
        return pagamentoOsService.totalPagoOs(osCod);
    }
}
