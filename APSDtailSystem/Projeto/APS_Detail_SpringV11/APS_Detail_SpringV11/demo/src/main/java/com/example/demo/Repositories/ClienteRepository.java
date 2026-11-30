package com.example.demo.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.Model.ClienteEntity;

public interface ClienteRepository extends JpaRepository<ClienteEntity, Long> {

    // -------------------------- PROCEDURE -------------------------
    // sp_CadastrarCliente nao devolve result set, por isso @Modifying (executeUpdate).
    // @observacao aceita NULL: o DECLARE + CAST evita erro de tipo ao enviar NULL pelo JDBC.
        @Modifying
        @Query(value = "declare @obs varchar(100) = cast(:observacao as varchar(100)); "
                + "exec sp_CadastrarCliente @nome = :nome, @cpf = :cpf, @status = :status, @fone = :fone, "
                + "@observacao = @obs, @email = :email, @clienteAvl = :clienteAvl", nativeQuery = true)
        void chamarSpCadastrarCliente(@Param("nome") String nome,
                                @Param("cpf") String cpf,
                                @Param("status") Integer status,
                                @Param("fone") String fone,
                                @Param("observacao") String observacao,
                                @Param("email") String email,
                                @Param("clienteAvl") Integer clienteAvl);

    // -------------------------- FUNCTION --------------------------
        @Query(value = "select :clienteId as clienteId, dbo.fc_QuantidadeOsCliente(:clienteId) as qtdOrdensServico",
                nativeQuery = true)
        List<Object[]> chamarFcQuantidadeOsCliente(@Param("clienteId") Integer clienteId);
}
