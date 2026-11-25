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

import com.example.demo.Model.FuncionarioEntity;
import com.example.demo.Services.FuncionarioService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/Funcionario")
@RequiredArgsConstructor
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    @GetMapping
    public List<FuncionarioEntity> listarFuncionarios(){
        return funcionarioService.listarFuncionarios();
    }

    @GetMapping("/{id}")
    public Optional<FuncionarioEntity> buscarPorId(@PathVariable Long id){
        return funcionarioService.buscarFuncionarioPorId(id);
    }

    @PostMapping
    public ResponseEntity<FuncionarioEntity> cadastrarFuncionario(@RequestBody FuncionarioEntity Funcionario){
        FuncionarioEntity novaFuncionario = funcionarioService.save(Funcionario);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaFuncionario);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(funcionarioService.deletarFuncionario(id)){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.notFound().build();
    }
    


}