package com.example.demo.Entities;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Table(name = "Checklist")
@AllArgsConstructor
@NoArgsConstructor
public class ChecklistEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    @Column(name = "data_hora", nullable = false)
    private LocalDateTime data_hora;

    // ---------------------------------------------------------- //

    // Chaves Estrangeiras {

    // Relacionamento 1 - 1
    @OneToOne
    private OrdemDeServiçoEntity OrdemDeServico;

    // Relacionamentos 1 - N
    @ManyToOne
    private VeiculoEntity veiculo;
    @ManyToOne
    private FuncionarioEntity funcionario;

    // Relacionamento N - N
    @ManyToMany
    private ItemEntity item;

    // }

}
