package com.example.demo.Controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.PessoaEntity;
import com.example.demo.Services.PessoaService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Pessoa")
@RequiredArgsConstructor
public class PessoaController {

    private final PessoaService pessoaService;

    @GetMapping
    public List<PessoaEntity> listarPessoas(){
        return pessoaService.listarTodasPessoas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PessoaEntity> buscarPorId(@PathVariable Long id){
        return pessoaService.buscarPessoaPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PessoaEntity> cadastrarPessoa(@RequestBody PessoaEntity Pessoa){
        PessoaEntity novaPessoa = pessoaService.save(Pessoa);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaPessoa);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(pessoaService.deletarPessoa(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<PessoaEntity> atualizar(@PathVariable("id") Long id, @RequestBody PessoaEntity dados) {
        return pessoaService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ---------------------------- VIEW ----------------------------
    @GetMapping("/view/clientes")
    public List<Object[]> viewClientes() {
        return pessoaService.listarViewClientes();
    }
}
