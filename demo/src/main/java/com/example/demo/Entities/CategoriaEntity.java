package com.example.demo.Entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data // Getters and Setters
@AllArgsConstructor // Constructor with Parameters
@NoArgsConstructor  // Constructor without Parameters
@Entity
@Table(name="Categoria")
public class CategoriaEntity {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private int codigo;

    @Column(name="classificacao", length = 50, nullable = false)
    private String classificacao;

    // -------------------------------------------------------- //

    // Chaves Estrangeiras {

    //Relacionamento 1 - N
    @OneToMany
    private VeiculoEntity veiculo;

    // }

}
