package com.example.demo.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.Model.VeiculoEntity;

public interface VeiculoRepository extends JpaRepository<VeiculoEntity, String> {

    // ---------------------------- VIEW ----------------------------
    @Query(value = "select * from vw_HistoricoVeiculo", nativeQuery = true)
        List<Object[]> chamarViewHistoricoVeiculo();

        // -------------------------- PROCEDURE -------------------------
        // sp_CadastrarVeiculo nao devolve result set, por isso @Modifying (executeUpdate)
        @Modifying
        @Query(value = "exec sp_CadastrarVeiculo @placa = :placa, @cor = :cor, @modelo = :modelo, "
                + "@status = :status, @veiculoCat = :veiculoCat, @veiculoCli = :veiculoCli", nativeQuery = true)
        void chamarSpCadastrarVeiculo(@Param("placa") String placa,
                                @Param("cor") String cor,
                                @Param("modelo") String modelo,
                                @Param("status") Integer status,
                                @Param("veiculoCat") Integer veiculoCat,
                                @Param("veiculoCli") Integer veiculoCli);
}
