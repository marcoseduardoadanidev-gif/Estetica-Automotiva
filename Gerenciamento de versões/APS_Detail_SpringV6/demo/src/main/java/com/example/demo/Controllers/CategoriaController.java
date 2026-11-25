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

import com.example.demo.Model.CategoriaEntity;
import com.example.demo.Services.CategoriaService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Categoria")
@RequiredArgsConstructor
public class CategoriaController {

    private final CategoriaService categoriaService;

    @GetMapping
    public List<CategoriaEntity> listarCategorias(){
        return categoriaService.listarTodasCategorias();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoriaEntity> buscarPorId(@PathVariable Long id){
        return categoriaService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CategoriaEntity> cadastrarCategoria(@RequestBody CategoriaEntity categoria){
        CategoriaEntity novaCategoria = categoriaService.save(categoria);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaCategoria);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(categoriaService.deletarCategoria(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<CategoriaEntity> atualizar(@PathVariable("id") Long id, @RequestBody CategoriaEntity dados) {
        return categoriaService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
