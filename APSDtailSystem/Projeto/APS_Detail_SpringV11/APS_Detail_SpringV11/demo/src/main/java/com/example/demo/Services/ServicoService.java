package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.ServicoEntity;
import com.example.demo.Repositories.ServicoRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServicoService {

    private final ServicoRepository servicoRepository;

    //Listar serviços
    public List<ServicoEntity> listarServicos(){
        return servicoRepository.findAll();
    }

    //Buscar Servico Por id
    public Optional<ServicoEntity> buscarServicoPorId(Long id){
        return servicoRepository.findById(id);
    }

    //Cadastrar Servico
    public ResponseEntity<ServicoEntity> cadstrarServico(@PathVariable ServicoEntity servico){
        ServicoEntity novoServico = servicoRepository.save(servico);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoServico);
    }

    //Deletar Servico
    public boolean deletarServico(Long id){
        if(servicoRepository.existsById(id)){
            servicoRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public ServicoEntity save(ServicoEntity servico) {
        return servicoRepository.save(servico);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<ServicoEntity> atualizar(Long id, ServicoEntity dados) {
        return servicoRepository.findById(id).map(existente -> {
            dados.setCodigo(id);
            return servicoRepository.save(dados);
        });
    }
}
