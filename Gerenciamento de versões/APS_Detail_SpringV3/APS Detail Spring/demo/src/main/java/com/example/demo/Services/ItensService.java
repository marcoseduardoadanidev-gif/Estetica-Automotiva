package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.Model.ItemEntity;
import com.example.demo.Repositories.ItemRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ItensService {

    private final ItemRepository itensRepository;
    
    //consultar todos os itens
    public List<ItemEntity>listarTodosItens(){
        return itensRepository.findAll();
    }

    // consultar item po id
    public Optional<ItemEntity> listarItemPorId(Long id){
        return itensRepository.findById(id);
    }

    //cadastrar item no sistema
    public ResponseEntity<ItemEntity> cadastrarItem(@PathVariable ItemEntity item){
        ItemEntity novoItem = itensRepository.save(item);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoItem);
    }

    // Deletar Item por Id
    public boolean deletarItemPorId(Long id){
        if(itensRepository.existsById(id)){
            itensRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public ItemEntity save(ItemEntity Item) {
        return itensRepository.save(Item);
    }

    // Atualizar (PUT): substitui os dados do registro existente
    public Optional<ItemEntity> atualizar(Long id, ItemEntity dados) {
        return itensRepository.findById(id).map(existente -> {
            dados.setCodigo(id);
            return itensRepository.save(dados);
        });
    }
}
