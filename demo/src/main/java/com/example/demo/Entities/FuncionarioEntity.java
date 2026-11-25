package com.example.demo.Entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrimaryKeyJoinColumn;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@PrimaryKeyJoinColumn(name = "codigo")
public class FuncionarioEntity {

    @Column(name = "salario", nullable = false)
    private double salario;


    // -------------------------------------------------------- //

    // Chaves Estrangeiras {

    //Relacionamento 1 - N
    @OneToMany
    private ChecklistEntity checklist;

    // }

    
}
