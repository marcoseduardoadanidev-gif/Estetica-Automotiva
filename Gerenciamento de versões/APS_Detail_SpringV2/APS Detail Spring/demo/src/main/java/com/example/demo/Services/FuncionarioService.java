package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.FuncionarioEntity;
import com.example.demo.Repositories.FuncionarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FuncionarioService {

    private final FuncionarioRepository funcionarioRepository;

    public List<FuncionarioEntity> listarFuncionarios(){
        return funcionarioRepository.findAll();
    }

    public Optional<FuncionarioEntity> buscarFuncionarioPorId(Long id){
        return funcionarioRepository.findById(id);
    }

    public ResponseEntity<FuncionarioEntity> cadastrarFuncionario(@PathVariable FuncionarioEntity funcionario){
        FuncionarioEntity novoFuncionario = funcionarioRepository.save(funcionario);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoFuncionario);
    }

    public boolean deletarFuncionario(Long id){
        if(funcionarioRepository.existsById(id)){
            funcionarioRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public FuncionarioEntity save(FuncionarioEntity funcionario) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'save'");
    }
}
