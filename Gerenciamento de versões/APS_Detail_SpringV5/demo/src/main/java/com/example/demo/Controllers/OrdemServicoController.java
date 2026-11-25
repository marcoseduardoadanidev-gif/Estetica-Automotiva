package com.example.demo.Controllers;

import org.springframework.web.bind.annotation.PutMapping;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.OrdemDeServicoEntity;
import com.example.demo.Services.OrdemServicoService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/OrdemServico")
@RequiredArgsConstructor
public class OrdemServicoController {

    private final OrdemServicoService ordemServicoService;

    @GetMapping
    public List<OrdemDeServicoEntity> listarOrdemServicos(){
        return ordemServicoService.listarTodasOs();
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrdemDeServicoEntity> buscarPorId(@PathVariable Long id){
        return ordemServicoService.consultarOsPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<OrdemDeServicoEntity> cadastrarOrdemServico(@RequestBody OrdemDeServicoEntity OrdemServico){
        OrdemDeServicoEntity novaOrdemServico = ordemServicoService.save(OrdemServico);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaOrdemServico);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(ordemServicoService.deletarOs(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<OrdemDeServicoEntity> atualizar(@PathVariable("id") Long id, @RequestBody OrdemDeServicoEntity dados) {
        return ordemServicoService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
