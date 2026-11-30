package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.demo.Model.VeiculoEntity;
import com.example.demo.Repositories.VeiculoRepository;

import lombok.RequiredArgsConstructor;
import com.example.demo.Dto.CadastrarVeiculoRequest;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;

    //consultar todos
    public List<VeiculoEntity> listarVeiculos(){
        return veiculoRepository.findAll();
    }

    //consultar por id
    public Optional<VeiculoEntity> consultarVeiculo(String placa){
        return veiculoRepository.findById(placa);
    }

    //Cadastrar veiculos
    public ResponseEntity<VeiculoEntity> cadastrarVeiculo(@RequestBody VeiculoEntity veiculo){
        VeiculoEntity novoVeiculo = veiculoRepository.save(veiculo);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoVeiculo);
    }

    //Deletar veiculo
    public boolean deletarVeiculo(String placa){
        if(veiculoRepository.existsById(placa)){
            veiculoRepository.deleteById(placa);
            return true;
        }
        return false;
    }

    public VeiculoEntity save(VeiculoEntity veiculo) {
        return veiculoRepository.save(veiculo);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<VeiculoEntity> atualizar(String id, VeiculoEntity dados) {
        return veiculoRepository.findById(id).map(existente -> {
            dados.setPlaca(id);
            return veiculoRepository.save(dados);
        });
    }

    // ---------------------------- VIEW ----------------------------
    public List<Object[]> listarViewHistoricoVeiculo() {
        return veiculoRepository.chamarViewHistoricoVeiculo();
    }

    // -------------------------- PROCEDURE -------------------------
    @Transactional
    public void cadastrarVeiculoProcedure(CadastrarVeiculoRequest d) {
        veiculoRepository.chamarSpCadastrarVeiculo(
                d.placa(), d.cor(), d.modelo(), d.status(), d.veiculoCat(), d.veiculoCli());
    }
}
