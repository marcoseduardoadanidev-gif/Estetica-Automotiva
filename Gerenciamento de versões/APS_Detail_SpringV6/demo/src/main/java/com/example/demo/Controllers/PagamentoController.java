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

import com.example.demo.Model.PagamentoEntity;
import com.example.demo.Services.PagamentoService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Pagamento")
@RequiredArgsConstructor
public class PagamentoController {

    private final PagamentoService pagamentoService;

    @GetMapping
    public List<PagamentoEntity> listarPagamentos(){
        return pagamentoService.listarPagamentos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PagamentoEntity> buscarPorId(@PathVariable Long id){
        return pagamentoService.consultarPagamentoPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PagamentoEntity> cadastrarPagamento(@RequestBody PagamentoEntity Pagamento){
        PagamentoEntity novaPagamento = pagamentoService.save(Pagamento);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaPagamento);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(pagamentoService.deleatrPagamentoPorId(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<PagamentoEntity> atualizar(@PathVariable("id") Long id, @RequestBody PagamentoEntity dados) {
        return pagamentoService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
