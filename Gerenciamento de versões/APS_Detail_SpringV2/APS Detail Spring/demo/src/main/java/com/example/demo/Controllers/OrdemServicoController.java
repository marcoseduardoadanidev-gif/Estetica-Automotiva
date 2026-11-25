package com.example.demo.Controllers;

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
    public Optional<OrdemDeServicoEntity> buscarPorId(@PathVariable Long id){
        return ordemServicoService.consultarOsPorId(id);
    }

    @PostMapping
    public ResponseEntity<OrdemDeServicoEntity> cadastrarOrdemServico(@RequestBody OrdemDeServicoEntity OrdemServico){
        OrdemDeServicoEntity novaOrdemServico = ordemServicoService.save(OrdemServico);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaOrdemServico);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(ordemServicoService.deletarOs(id)){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.notFound().build();
    }
    


}
