package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.demo.Model.CategoriaEntity;
import com.example.demo.Repositories.CategoriaRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoriaService {

    private final CategoriaRepository categoriaReporitory;

    public List<CategoriaEntity> listarTodasCategorias(){
        return categoriaReporitory.findAll();
    }

    public Optional<CategoriaEntity> buscarPorId(Long id){
        return categoriaReporitory.findById(id);
    }

    public ResponseEntity<CategoriaEntity> cadastrarCategoria(@RequestBody CategoriaEntity categoria){
        CategoriaEntity novaCategoria = categoriaReporitory.save(categoria);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaCategoria);
    }

    public boolean deletarCategoria(Long id){
        if(categoriaReporitory.existsById(id)){
            categoriaReporitory.deleteById(id);
            return true;
        }
        return false;
    }

    public CategoriaEntity save(CategoriaEntity categoria) {
        return categoriaReporitory.save(categoria);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<CategoriaEntity> atualizar(Long id, CategoriaEntity dados) {
        return categoriaReporitory.findById(id).map(existente -> {
            dados.setCodigo(id);
            return categoriaReporitory.save(dados);
        });
    }
}
