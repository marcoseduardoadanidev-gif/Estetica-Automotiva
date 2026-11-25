package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.demo.Model.PessoaEntity;
import com.example.demo.Repositories.PessoaRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PessoaService {

    private final PessoaRepository pessoaRepository;

    public List<PessoaEntity> listarTodasPessoas(){
        return pessoaRepository.findAll();
    }

    public Optional<PessoaEntity>buscarPessoaPorId(Long codigo){
        return pessoaRepository.findById(codigo);
    }

    public ResponseEntity<PessoaEntity> cadastrarPessoa(@RequestBody PessoaEntity pessoa){
        PessoaEntity novaPessoa = pessoaRepository.save(pessoa);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaPessoa);

    }

    public boolean deletarPessoa(Long codigo){
        if(pessoaRepository.existsById(codigo)){
            pessoaRepository.deleteById(codigo);
            return true;
        }
        return false;
    }

    public PessoaEntity save(PessoaEntity Pessoa) {
        return pessoaRepository.save(Pessoa);
    }

    

    // Atualizar (PUT): copia os campos de PessoaEntity para o registro existente
    public Optional<PessoaEntity> atualizar(Long id, PessoaEntity dados) {
        return pessoaRepository.findById(id).map(existente -> {
            existente.setNome(dados.getNome());
            existente.setCpf(dados.getCpf());
            existente.setFone(dados.getFone());
            if (dados.getStatus() != null) existente.setStatus(dados.getStatus());
            existente.setEmail(dados.getEmail());
            return pessoaRepository.save(existente);
        });
    }

    // ---------------------------- VIEW ----------------------------
    public List<Object[]> listarViewClientes() {
        return pessoaRepository.chamarViewCliente();
    }
}
