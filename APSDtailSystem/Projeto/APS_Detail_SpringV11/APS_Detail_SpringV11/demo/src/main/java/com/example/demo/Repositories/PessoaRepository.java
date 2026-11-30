package com.example.demo.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.PessoaEntity;
import java.util.List;
import org.springframework.data.jpa.repository.Query;

public interface PessoaRepository extends JpaRepository<PessoaEntity, Long> {
    @Query(value="select * from vw_Clientes", nativeQuery=true)
    List<Object[]> chamarViewCliente();
}
