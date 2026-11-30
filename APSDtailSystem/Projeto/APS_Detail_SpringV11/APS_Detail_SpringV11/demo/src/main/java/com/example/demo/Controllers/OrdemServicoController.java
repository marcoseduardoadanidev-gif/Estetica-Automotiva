package com.example.demo.Controllers;

import java.util.List;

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

import com.example.demo.Dto.ErroResponse;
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
    public ResponseEntity<OrdemDeServicoEntity> buscarPorId(@PathVariable Long id){
        return ordemServicoService.consultarOsPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<OrdemDeServicoEntity> cadastrarOrdemServico(@RequestBody OrdemDeServicoEntity OrdemServico){
        OrdemDeServicoEntity novaOrdemServico = ordemServicoService.save(OrdemServico);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaOrdemServico);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(ordemServicoService.deletarOs(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<OrdemDeServicoEntity> atualizar(@PathVariable("id") Long id, @RequestBody OrdemDeServicoEntity dados) {
        return ordemServicoService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ---------------------------- VIEW ----------------------------
    @GetMapping("/view/detalhadas")
    public List<Object[]> viewOrdemServicoDetalhadas() {
        return ordemServicoService.listarViewOrdemServicoDetalhadas();
    }

    // -------------------------- PROCEDURE -------------------------
    @PutMapping("/sp/finalizar/{osCod}")
    public ResponseEntity<?> finalizarOs(@PathVariable("osCod") Integer osCod) {
        try {
            List<Object[]> os = ordemServicoService.finalizarOs(osCod);
            if (os.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(os);
        } catch (DataAccessException e) {
            return ResponseEntity.badRequest().body(ErroResponse.de(e));
        }
    }

    // -------------------------- FUNCTIONS -------------------------
    @GetMapping("/fn/total/{osCod}")
    public List<Object[]> fnTotalOs(@PathVariable("osCod") Integer osCod) {
        return ordemServicoService.totalOsFn(osCod);
    }

    @GetMapping("/fn/calc-total/{osCod}")
    public List<Object[]> fcCalcTotalOs(@PathVariable("osCod") Integer osCod) {
        return ordemServicoService.totalOsCalculado(osCod);
    }
}
