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

import com.example.demo.Model.CategoriaClienteEntity;
import com.example.demo.Services.CategoriaClienteService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/CategoriaCliente")
@RequiredArgsConstructor
public class CategoriaClienteController {

    private final CategoriaClienteService categoriaClienteService;

    @GetMapping
    public List<CategoriaClienteEntity> listarCategoriaClientes(){
        return categoriaClienteService.listarTodasClassificacoes();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoriaClienteEntity> buscarPorId(@PathVariable int id){
        return categoriaClienteService.listarClassificacao(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CategoriaClienteEntity> cadastrarCategoriaCliente(@RequestBody CategoriaClienteEntity CategoriaCliente){
        CategoriaClienteEntity novaCategoriaCliente = categoriaClienteService.save(CategoriaCliente);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaCategoriaCliente);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable int id){
        if(categoriaClienteService.deletarCategoria(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<CategoriaClienteEntity> atualizar(@PathVariable("id") int id, @RequestBody CategoriaClienteEntity dados) {
        return categoriaClienteService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
