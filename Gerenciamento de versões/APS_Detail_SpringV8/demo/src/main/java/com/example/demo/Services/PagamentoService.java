package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.PagamentoEntity;
import com.example.demo.Repositories.PagamentosRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PagamentoService {

    private final PagamentosRepository pagamentosRepository;

    //Listar todos pagamentos
    public List<PagamentoEntity> listarPagamentos(){
        return pagamentosRepository.findAll();
    }

    //Consultar Pagamento pelo Id
    public Optional<PagamentoEntity> consultarPagamentoPorId(Long id){
        return pagamentosRepository.findById(id);
    }

    //Inserir pagamento no sistema
    public ResponseEntity<PagamentoEntity> inserirPagamento(@PathVariable PagamentoEntity pagamento){
        PagamentoEntity novoPagamento = pagamentosRepository.save(pagamento);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoPagamento);
    }

    //Deletar pagamento
    public boolean deleatrPagamentoPorId(Long id){
        if(pagamentosRepository.existsById(id)){
            pagamentosRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public PagamentoEntity save(PagamentoEntity pagamento) {
        return pagamentosRepository.save(pagamento);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<PagamentoEntity> atualizar(Long id, PagamentoEntity dados) {
        return pagamentosRepository.findById(id).map(existente -> {
            dados.setCodigo(id);
            return pagamentosRepository.save(dados);
        });
    }
}
