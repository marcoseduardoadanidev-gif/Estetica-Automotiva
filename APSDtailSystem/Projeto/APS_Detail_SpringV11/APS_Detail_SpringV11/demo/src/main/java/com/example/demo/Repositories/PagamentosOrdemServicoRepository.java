package com.example.demo.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.ChavesCompostas.PagamentosOrdemServicoId;
import com.example.demo.Model.PagamentosOrdemServico;

public interface PagamentosOrdemServicoRepository
            extends JpaRepository<PagamentosOrdemServico, PagamentosOrdemServicoId> {

    // ---------------------------- VIEW ----------------------------
    @Query(value = "select * from vw_PagamentosDetalhados", nativeQuery = true)
    List<Object[]> chamarViewPagamentosDetalhados();

    // -------------------------- FUNCTION --------------------------
    @Query(value = "select :osCod as osCod, dbo.fc_TotalPagoOs(:osCod) as totalPago", nativeQuery = true)
    List<Object[]> chamarFcTotalPagoOs(@Param("osCod") Integer osCod);
}
