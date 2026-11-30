package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.ChavesCompostas.ItensChecklistId;
import com.example.demo.Model.ItensChecklist;
import com.example.demo.Repositories.ItensChecklistRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ItensChecklistService {

    private final ItensChecklistRepository itensChecklistRepository;

    public List<ItensChecklist> listarRelacoesChecklist(){
        return itensChecklistRepository.findAll();
    }

    public Optional<ItensChecklist> buscarRelacaoChecklist(ItensChecklistId itensChecklistId){
        return itensChecklistRepository.findById(itensChecklistId);
    }

    public ResponseEntity<ItensChecklist> novaRelacaoDeChecklist(@PathVariable ItensChecklist itensChecklist){
        ItensChecklist novaRelacao = itensChecklistRepository.save(itensChecklist);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaRelacao);
    }

    public boolean deletarRelacao(ItensChecklistId itensChecklistId){
        if(itensChecklistRepository.existsById(itensChecklistId)){
            itensChecklistRepository.deleteById(itensChecklistId);
            return true;
        }
        return false;
    }

    public ItensChecklist save(ItensChecklist itensChecklist) {
        return itensChecklistRepository.save(itensChecklist);
    }

    // Atualizar (PUT): a chave composta (item + checklist) nao muda
    public Optional<ItensChecklist> atualizar(ItensChecklistId id, ItensChecklist dados) {
        return itensChecklistRepository.findById(id).map(existente -> {
            if (dados.getStatus() != null) existente.setStatus(dados.getStatus());
            existente.setObservacao(dados.getObservacao());
            existente.setQtd(dados.getQtd());
            return itensChecklistRepository.save(existente);
        });
    }
}
