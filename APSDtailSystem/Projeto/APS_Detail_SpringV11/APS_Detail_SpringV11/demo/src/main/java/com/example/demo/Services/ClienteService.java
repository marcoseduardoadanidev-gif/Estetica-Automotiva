package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.ClienteEntity;
import com.example.demo.Repositories.ClienteRepository;

import lombok.RequiredArgsConstructor;
import com.example.demo.Dto.CadastrarClienteRequest;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public List<ClienteEntity> listarClientes(){
        return clienteRepository.findAll();
    }

    public Optional<ClienteEntity> buscarClientePorId(Long id){
        return clienteRepository.findById(id);
    }

    public ResponseEntity<ClienteEntity> cadastrarCliente(@PathVariable ClienteEntity cliente){
        ClienteEntity novoCliente = clienteRepository.save(cliente);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoCliente);
    }

    public boolean deletarCliente(Long id){
        if(clienteRepository.existsById(id)){
            clienteRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public ClienteEntity save(ClienteEntity cliente) {
        return clienteRepository.save(cliente);
    }
    

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<ClienteEntity> atualizar(Long id, ClienteEntity dados) {
        return clienteRepository.findById(id).map(existente -> {
            dados.setCodigo(id);
            return clienteRepository.save(dados);
        });
    }

    // -------------------------- PROCEDURE -------------------------
    @Transactional
    public void cadastrarClienteProcedure(CadastrarClienteRequest d) {
        clienteRepository.chamarSpCadastrarCliente(
                d.nome(), d.cpf(), d.status(), d.fone(), d.observacao(), d.email(), d.clienteAvl());
    }

    // -------------------------- FUNCTION --------------------------
    public List<Object[]> quantidadeOsCliente(Integer clienteId) {
        return clienteRepository.chamarFcQuantidadeOsCliente(clienteId);
    }
}
