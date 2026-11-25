package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.ChecklistEntity;
import com.example.demo.Repositories.ChecklistRepository;

import lombok.RequiredArgsConstructor;
import com.example.demo.Dto.CriarChecklistRequest;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ChecklistService {

    private final ChecklistRepository checklistRepository;

    // Listar todos checklists
    public List<ChecklistEntity> listarTodosChecklists(){
        return checklistRepository.findAll();
    }

    //Listar por id
    public Optional<ChecklistEntity> listarChecklistPOrId(Long id){
        return checklistRepository.findById(id);
    }

    //Abrir um novo checklist
    public ResponseEntity<ChecklistEntity> abrirChecklist(@PathVariable ChecklistEntity checklist){
        ChecklistEntity novoChecklist = checklistRepository.save(checklist);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoChecklist);
    }

    //deletarChecklist
    public boolean deletarChecklistPorId(Long id){
        if(checklistRepository.existsById(id)){
            checklistRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public ChecklistEntity save(ChecklistEntity checklist) {
        return checklistRepository.save(checklist);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<ChecklistEntity> atualizar(Long id, ChecklistEntity dados) {
        return checklistRepository.findById(id).map(existente -> {
            dados.setId(id);
            return checklistRepository.save(dados);
        });
    }

    // -------------------------- PROCEDURE -------------------------
    @Transactional
    public void criarChecklistProcedure(CriarChecklistRequest d) {
        checklistRepository.chamarSpCriarChecklist(d.veiculoCh(), d.funcionarioCh());
    }
}
