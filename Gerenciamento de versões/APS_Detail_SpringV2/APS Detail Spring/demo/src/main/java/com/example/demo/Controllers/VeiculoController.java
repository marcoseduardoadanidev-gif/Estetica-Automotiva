package com.example.demo.Controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.demo.Model.VeiculoEntity;
import com.example.demo.Services.VeiculoService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/Veiculo")
@RequiredArgsConstructor
public class VeiculoController {

    private final VeiculoService veiculoService;

    @GetMapping
    public List<VeiculoEntity> listarTodos(){
        return veiculoService.listarVeiculos();
    }


    @GetMapping("/{placa}")
    public Optional<VeiculoEntity> encontrarVeiculo(String placa){
        return veiculoService.consultarVeiculo(placa);
    }

    @PostMapping
    public ResponseEntity<VeiculoEntity> cadastrarVeiculo(@RequestBody VeiculoEntity veiculo){
        VeiculoEntity novoVeiculo = veiculoService.save(veiculo);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoVeiculo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarVeiculo(@PathVariable String placa){
        if(veiculoService.deletarVeiculo(placa)){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
