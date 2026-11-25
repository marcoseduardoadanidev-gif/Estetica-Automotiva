package com.example.demo.Entities;

import org.hibernate.annotations.ManyToAny;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "Veiculos")
public class VeiculoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String placa;

    @Column(name= "modelo", length = 50, nullable = false)
    private String modelo;

    @Column(name = "cor", length = 30, nullable = false)
    private String cor;
    

    // Chaves Estrangeiras {
    
    // Relacionamento 1 - N
    @ManyToOne
    private CategoriaEntity categoria;
    @OneToMany
    private ChecklistEntity checklist;
    @ManyToOne
    private ClienteEntity cliente;

    // }

}