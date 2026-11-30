package com.example.demo.Dto;

/** Corpo da chamada de sp_CadastrarCliente. */
public record CadastrarClienteRequest(
        String nome,
        String cpf,
        Integer status,
        String fone,
        String observacao,
        String email,
        Integer clienteAvl) {
}
