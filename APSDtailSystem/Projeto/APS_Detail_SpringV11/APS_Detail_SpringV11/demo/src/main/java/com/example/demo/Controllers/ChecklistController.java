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

import com.example.demo.Model.ChecklistEntity;
import com.example.demo.Services.ChecklistService;

import lombok.RequiredArgsConstructor;
import java.util.Map;
import org.springframework.dao.DataAccessException;
import com.example.demo.Dto.CriarChecklistRequest;
import com.example.demo.Dto.ErroResponse;


@RestController
@RequestMapping("/Checklist")
@RequiredArgsConstructor
public class ChecklistController {

    private final ChecklistService checklistService;

    @GetMapping
    public List<ChecklistEntity> listarChecklists(){
        return checklistService.listarTodosChecklists();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChecklistEntity> buscarPorId(@PathVariable Long id){
        return checklistService.listarChecklistPOrId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ChecklistEntity> cadastrarChecklist(@RequestBody ChecklistEntity Checklist){
        ChecklistEntity novaChecklist = checklistService.save(Checklist);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaChecklist);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(checklistService.deletarChecklistPorId(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<ChecklistEntity> atualizar(@PathVariable("id") Long id, @RequestBody ChecklistEntity dados) {
        return checklistService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // -------------------------- PROCEDURE -------------------------
    @PostMapping("/sp/criar")
    public ResponseEntity<?> spCriarChecklist(@RequestBody CriarChecklistRequest dados) {
        try {
            checklistService.criarChecklistProcedure(dados);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("mensagem", "Checklist criado com sucesso"));
        } catch (DataAccessException e) {
            return ResponseEntity.badRequest().body(ErroResponse.de(e));
        }
    }
}
