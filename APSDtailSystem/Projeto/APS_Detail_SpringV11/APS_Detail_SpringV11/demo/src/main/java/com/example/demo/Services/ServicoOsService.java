package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.ChavesCompostas.ServicosOsId;
import com.example.demo.Model.ServicosOs;
import com.example.demo.Repositories.ServicosOsRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServicoOsService {

    private final ServicosOsRepository servicoOsRepository;

    public List<ServicosOs> listarRelacoesOs(){
        return servicoOsRepository.findAll();
    }

    public Optional<ServicosOs> buscarRelacaoOs(ServicosOsId servicosOsId){
        return servicoOsRepository.findById(servicosOsId);
    }

    public ServicosOs criarNovaRelacaoServicos(ServicosOs servicosOs){
        return servicoOsRepository.save(servicosOs);
    }

    public boolean deletarRelacao(ServicosOsId servicosOsId){
        if(servicoOsRepository.existsById(servicosOsId)){
            servicoOsRepository.deleteById(servicosOsId);
            return true;
        }
        return false;
    }

    // Atualizar (PUT): a chave composta (servico + ordemServico) nao muda
    public Optional<ServicosOs> atualizar(ServicosOsId id, ServicosOs dados) {
        return servicoOsRepository.findById(id).map(existente -> {
            existente.setQtd(dados.getQtd());
            existente.setValorPraticado(dados.getValorPraticado());
            return servicoOsRepository.save(existente);
        });
    }
}
