package com.example.demo.Repositories;

import com.example.demo.Model.PagamentoEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PagamentosRepository extends JpaRepository<PagamentoEntity, Long> {

}
