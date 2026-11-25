package com.example.demo.Entities;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "Pagamentos")
public class PagamentoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "tipo", length = 50, nullable = false)
    private String tipo;

    @Column(name = "data", nullable = false)
    private LocalDateTime data;

    // -------------------------------------------------------- //

    // Chaves Estrangeiras {

    //Relacionamento N - N
    @ManyToMany
    private OrdemDeServiçoEntity OrdemDeServico;

    // }

}
