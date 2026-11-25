package com.example.demo.Controllers;

import org.springframework.web.bind.annotation.PutMapping;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.ClienteEntity;
import com.example.demo.Services.ClienteService;

import lombok.RequiredArgsConstructor;
import java.util.Map;
import org.springframework.dao.DataAccessException;
import com.example.demo.Dto.CadastrarClienteRequest;
import com.example.demo.Dto.ErroResponse;


@RestController
@RequestMapping("/Cliente")
@RequiredArgsConstructor
public class ClienteController {

    private final ClienteService clienteService;

    @GetMapping
    public List<ClienteEntity> listarClientes(){
        return clienteService.listarClientes();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClienteEntity> buscarPorId(@PathVariable Long id){
        return clienteService.buscarClientePorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ClienteEntity> cadastrarCliente(@RequestBody ClienteEntity cliente){
        ClienteEntity novoCliente = clienteService.save(cliente);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoCliente);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable Long id){
        if(clienteService.deletarCliente(id)){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Atualizar (PUT): envie o objeto completo no corpo
    @PutMapping("/{id}")
    public ResponseEntity<ClienteEntity> atualizar(@PathVariable("id") Long id, @RequestBody ClienteEntity dados) {
        return clienteService.atualizar(id, dados)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // -------------------------- PROCEDURE -------------------------
    @PostMapping("/sp/cadastrar")
    public ResponseEntity<?> spCadastrarCliente(@RequestBody CadastrarClienteRequest dados) {
        try {
            clienteService.cadastrarClienteProcedure(dados);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("mensagem", "Cliente cadastrado com sucesso"));
        } catch (DataAccessException e) {
            return ResponseEntity.badRequest().body(ErroResponse.de(e));
        }
    }

    // -------------------------- FUNCTION --------------------------
    @GetMapping("/fn/quantidade-os/{clienteId}")
    public List<Object[]> fcQuantidadeOsCliente(@PathVariable("clienteId") Integer clienteId) {
        return clienteService.quantidadeOsCliente(clienteId);
    }
}
