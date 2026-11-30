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

import com.example.demo.ChavesCompostas.ServicosOsId;
import com.example.demo.Model.ServicosOs;
import com.example.demo.Services.ServicoOsService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/ServicosOs")
@RequiredArgsConstructor
public class ServicosOsController {

    private final ServicoOsService servicosOsService;

    @GetMapping
    public List<ServicosOs> listarServicosOss() {
        return servicosOsService.listarRelacoesOs();
    }

    // chave composta: servico + ordemServico
    @GetMapping("/{servico}/{ordemServico}")
    public ResponseEntity<ServicosOs> buscarPorId(
            @PathVariable("servico") Long servico,
            @PathVariable("ordemServico") Long ordemServico) {
        return servicosOsService
                .buscarRelacaoOs(new ServicosOsId(servico, ordemServico))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ServicosOs> cadastrarServicosOs(@RequestBody ServicosOs servicosOs) {
        ServicosOs novaServicosOs = servicosOsService.criarNovaRelacaoServicos(servicosOs);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaServicosOs);
    }

    @DeleteMapping("/{servico}/{ordemServico}")
    public ResponseEntity<Void> deletarPorId(
            @PathVariable("servico") Long servico,
            @PathVariable("ordemServico") Long ordemServico) {
        if (servicosOsService.deletarRelacao(new ServicosOsId(servico, ordemServico))) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Atualizar (PUT): a chave composta vem do caminho e nao muda
    @PutMapping("/{servico}/{ordemServico}")
    public ResponseEntity<ServicosOs> atualizar(
            @PathVariable("servico") Long servico,
            @PathVariable("ordemServico") Long ordemServico,
            @RequestBody ServicosOs dados) {
        return servicosOsService.atualizar(new ServicosOsId(servico, ordemServico), dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
