package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.CategoriaClienteEntity;
import com.example.demo.Repositories.CategoriaClienteRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoriaClienteService {

    private final CategoriaClienteRepository categoriaClienteRepository;

    //Listar classificações de clientes
    public List<CategoriaClienteEntity> listarTodasClassificacoes(){
        return categoriaClienteRepository.findAll();
    }

    //Listar classificação por id
    public Optional<CategoriaClienteEntity> listarClassificacao(int id){
        return categoriaClienteRepository.findById(id);
    }

    //Cadastrar classificacao
    public ResponseEntity<CategoriaClienteEntity>cadastrarCategoriaPessoa(@PathVariable CategoriaClienteEntity categoriaCliente){
        CategoriaClienteEntity novaCategoriaCliente = categoriaClienteRepository.save(categoriaCliente);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaCategoriaCliente);
    }

    //Deletar categoria
    public boolean deletarCategoria(int id){
        if(categoriaClienteRepository.existsById(id)){
            categoriaClienteRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public CategoriaClienteEntity save(CategoriaClienteEntity categoriaCliente) {
        return categoriaClienteRepository.save(categoriaCliente);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<CategoriaClienteEntity> atualizar(int id, CategoriaClienteEntity dados) {
        return categoriaClienteRepository.findById(id).map(existente -> {
            dados.setCodigo(id);
            return categoriaClienteRepository.save(dados);
        });
    }
}
