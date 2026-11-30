package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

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
@Table(name="CategoriaVeiculos")
public class CategoriaEntity {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long codigo;

    @Column(name="descricao", length = 50, nullable = false)
    private String classificacao;

    // -------------------------------------------------------- //

    // Chaves Estrangeiras {

    //Relacionamento 1 - N
    @OneToMany(mappedBy="categoria")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<VeiculoEntity> veiculo;

    // }

}
