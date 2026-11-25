package com.example.demo.Services;

import org.springframework.stereotype.Service;
import com.example.demo.Model.OrdemDeServicoEntity;
import com.example.demo.Repositories.OrdemServicoRepository;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrdemServicoService {

    private final OrdemServicoRepository osRepository;

    //consultar todas OS's
    public List<OrdemDeServicoEntity> listarTodasOs(){
        return osRepository.findAll();
    }

    // Consultar OS por Id
    public Optional<OrdemDeServicoEntity> consultarOsPorId(Long id){
        return osRepository.findById(id);
    }

    //Abrir Ordem De Servico
    public ResponseEntity<OrdemDeServicoEntity> abrirOS(@PathVariable OrdemDeServicoEntity os ){
        OrdemDeServicoEntity novaOs = osRepository.save(os);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaOs);
    }

    //Apagar Ordem de Servico
    public boolean deletarOs(Long id){
        if(osRepository.existsById(id)){
            osRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public OrdemDeServicoEntity save(OrdemDeServicoEntity OrdemServico) {
        throw new UnsupportedOperationException("Not supported yet.");
    }

}
