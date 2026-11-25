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

import com.example.demo.Model.ServicoEntity;
import com.example.demo.Services.ServicoService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Servico")
@RequiredArgsConstructor
public class ServicoController {

    private final ServicoService servicoService;

    @GetMapping
    public List<ServicoEntity> listarServicos(){
        return servicoService.listarServicos();
    }

    @GetMapping("/{id}")
    public Optional<ServicoEntity> buscarPorId(@PathVariable Long id){
        return servicoService.buscarServicoPorId(id);
    }

    @PostMapping
    public ResponseEntity<ServicoEntity> cadastrarServico(@RequestBody ServicoEntity Servico){
        ServicoEntity novoServico = ServicoService.save(Servico);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoServico);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(servicoService.deletarServico(id)){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.notFound().build();
    }

}
