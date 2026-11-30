package com.example.demo.Dto;

/** Corpo da chamada de sp_CadastrarVeiculo. */
public record CadastrarVeiculoRequest(
        String placa,
        String cor,
        String modelo,
        Integer status,
        Integer veiculoCat,
        Integer veiculoCli) {
}
