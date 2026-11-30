package com.example.demo.Controllers;

import java.util.List;
import java.util.Map;

import org.springframework.dao.DataAccessException;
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

import com.example.demo.Dto.CadastrarVeiculoRequest;
import com.example.demo.Dto.ErroResponse;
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
    public ResponseEntity<VeiculoEntity> encontrarVeiculo(@PathVariable("placa") String placa){
        return veiculoService.consultarVeiculo(placa)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<VeiculoEntity> cadastrarVeiculo(@RequestBody VeiculoEntity veiculo){
        VeiculoEntity novoVeiculo = veiculoService.save(veiculo);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoVeiculo);
    }

    @DeleteMapping("/{placa}")
    public ResponseEntity<Void> deletarVeiculo(@PathVariable("placa") String placa){
        if(veiculoService.deletarVeiculo(placa)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{placa}")
    public ResponseEntity<VeiculoEntity> atualizar(@PathVariable("placa") String placa, @RequestBody VeiculoEntity dados) {
        return veiculoService.atualizar(placa, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ---------------------------- VIEW ----------------------------
    @GetMapping("/view/historico")
    public List<Object[]> viewHistoricoVeiculo() {
        return veiculoService.listarViewHistoricoVeiculo();
    }

    // -------------------------- PROCEDURE -------------------------
    @PostMapping("/sp/cadastrar")
    public ResponseEntity<?> spCadastrarVeiculo(@RequestBody CadastrarVeiculoRequest dados) {
        try {
            veiculoService.cadastrarVeiculoProcedure(dados);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("mensagem", "Veiculo cadastrado com sucesso"));
        } catch (DataAccessException e) {
            return ResponseEntity.badRequest().body(ErroResponse.de(e));
        }
    }
}
