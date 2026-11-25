package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.ChavesCompostas.PagamentosOrdemServicoId;
import com.example.demo.Model.PagamentosOrdemServico;
import com.example.demo.Repositories.PagamentosOrdemServicoRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PagamentoOsService {

    private final PagamentosOrdemServicoRepository pagamentosOrdemServicoRepository;

    public List<PagamentosOrdemServico> listarRelacaoPagamentos(){
        return pagamentosOrdemServicoRepository.findAll();
    }

    public Optional<PagamentosOrdemServico> listarRelacaoPorId(PagamentosOrdemServicoId pagamentosOrdemServicoId){
        return pagamentosOrdemServicoRepository.findById(pagamentosOrdemServicoId);
    }
    public PagamentosOrdemServico inserirNovaRelacaoPagamentos(PagamentosOrdemServico pagamentosOrdemServicoId) {
    return pagamentosOrdemServicoRepository.save(pagamentosOrdemServicoId);
    }

    public boolean deletarRelacaoPagamento(PagamentosOrdemServicoId pagamentosOrdemServicoId){
        if(pagamentosOrdemServicoRepository.existsById(pagamentosOrdemServicoId)){
            pagamentosOrdemServicoRepository.deleteById(pagamentosOrdemServicoId);
            return true;
        }
        return false;
    }

    // Atualizar (PUT): a chave composta (ordemServico + pagamento) nao muda
    public Optional<PagamentosOrdemServico> atualizar(PagamentosOrdemServicoId id, PagamentosOrdemServico dados) {
        return pagamentosOrdemServicoRepository.findById(id).map(existente -> {
            if (dados.getStatus() != null) existente.setStatus(dados.getStatus());
            if (dados.getValor() != null) existente.setValor(dados.getValor());
            existente.setData(dados.getData());
            return pagamentosOrdemServicoRepository.save(existente);
        });
    }

    // ---------------------------- VIEW ----------------------------
    public List<Object[]> listarViewPagamentosDetalhados() {
        return pagamentosOrdemServicoRepository.chamarViewPagamentosDetalhados();
    }

    // -------------------------- FUNCTION --------------------------
    public List<Object[]> totalPagoOs(Integer osCod) {
        return pagamentosOrdemServicoRepository.chamarFcTotalPagoOs(osCod);
    }
}
