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

import com.example.demo.Model.ItemEntity;
import com.example.demo.Services.ItensService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Item")
@RequiredArgsConstructor
public class ItemController {

    private final ItensService itensService;

    @GetMapping
    public List<ItemEntity> listarItems(){
        return itensService.listarTodosItens();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ItemEntity> buscarPorId(@PathVariable Long id){
        return itensService.listarItemPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ItemEntity> cadastrarItem(@RequestBody ItemEntity Item){
        ItemEntity novoItem = itensService.save(Item);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoItem);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(itensService.deletarItemPorId(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<ItemEntity> atualizar(@PathVariable("id") Long id, @RequestBody ItemEntity dados) {
        return itensService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
