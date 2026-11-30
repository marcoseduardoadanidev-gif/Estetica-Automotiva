package com.example.demo.Dto;

/** Corpo da chamada de sp_CriarChecklist. */
public record CriarChecklistRequest(
        String veiculoCh,
        Integer funcionarioCh) {
}
