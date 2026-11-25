package com.example.demo.Entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table (name="Pessoa")
@Inheritance(strategy = InheritanceType.JOINED)
public class PessoaEntity {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private int codigo;

    @Column (name="nome", length = 50, nullable = false)
    private String nome;
    
    @Column (name="cpf", length = 50, nullable = false)
    private String cpf;

    @Column (name="telefone", length = 50, nullable = false)
    private String telefone;
}
