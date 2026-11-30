package com.example.demo.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.Model.OrdemDeServicoEntity;

public interface OrdemServicoRepository extends JpaRepository<OrdemDeServicoEntity, Long> {

    // ---------------------------- VIEW ----------------------------
    @Query(value = "select * from vw_OrdemServicoDetalhadas", nativeQuery = true)
    List<Object[]> chamarViewOrdemServicoDetalhadas();

    // -------------------------- PROCEDURE -------------------------
    // sp_FinalizarOS faz UPDATE e depois SELECT, entao devolve a linha da OS
    @Query(value = "exec sp_FinalizarOS @osCod = :osCod", nativeQuery = true)
    List<Object[]> chamarSpFinalizarOS(@Param("osCod") Integer osCod);

    // -------------------------- FUNCTIONS -------------------------
    // Funcao escalar devolve 1 coluna so; o 2o campo (osCod) mantem o retorno como Object[]
    @Query(value = "select :osCod as osCod, dbo.fn_TotalOS(:osCod) as total", nativeQuery = true)
    List<Object[]> chamarFnTotalOS(@Param("osCod") Integer osCod);

    @Query(value = "select :osCod as osCod, dbo.fc_CalcTotalOs(:osCod) as total", nativeQuery = true)
    List<Object[]> chamarFcCalcTotalOs(@Param("osCod") Integer osCod);
}
