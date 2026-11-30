package com.example.demo.Dto;

import org.springframework.core.NestedExceptionUtils;

/**
 * Devolve ao cliente da API a mensagem original do SQL Server
 * (por exemplo, a do THROW 50001 de uma procedure).
 */
public record ErroResponse(String erro) {

    public static ErroResponse de(Throwable e) {
        return new ErroResponse(NestedExceptionUtils.getMostSpecificCause(e).getMessage());
    }
}
