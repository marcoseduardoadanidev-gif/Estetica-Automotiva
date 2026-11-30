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

import com.example.demo.ChavesCompostas.ItensChecklistId;
import com.example.demo.Model.ItensChecklist;
import com.example.demo.Services.ItensChecklistService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/ItensChecklist")
@RequiredArgsConstructor
public class ItensChecklistController {

    private final ItensChecklistService itensChecklistService;

    @GetMapping
    public List<ItensChecklist> listarItensChecklists() {
        return itensChecklistService.listarRelacoesChecklist();
    }

    // chave composta: item + checklist
    @GetMapping("/{item}/{checklist}")
    public ResponseEntity<ItensChecklist> buscarPorId(
            @PathVariable("item") Long item,
            @PathVariable("checklist") Long checklist) {
        return itensChecklistService
                .buscarRelacaoChecklist(new ItensChecklistId(item, checklist))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ItensChecklist> cadastrarItensChecklist(@RequestBody ItensChecklist itensChecklist) {
        ItensChecklist novaItensChecklist = itensChecklistService.save(itensChecklist);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaItensChecklist);
    }

    @DeleteMapping("/{item}/{checklist}")
    public ResponseEntity<Void> deletarPorId(
            @PathVariable("item") Long item,
            @PathVariable("checklist") Long checklist) {
        if (itensChecklistService.deletarRelacao(new ItensChecklistId(item, checklist))) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Atualizar (PUT): a chave composta vem do caminho e nao muda
    @PutMapping("/{item}/{checklist}")
    public ResponseEntity<ItensChecklist> atualizar(
            @PathVariable("item") Long item,
            @PathVariable("checklist") Long checklist,
            @RequestBody ItensChecklist dados) {
        return itensChecklistService.atualizar(new ItensChecklistId(item, checklist), dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
