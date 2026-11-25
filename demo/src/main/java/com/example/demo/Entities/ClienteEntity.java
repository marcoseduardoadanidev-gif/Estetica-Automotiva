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
public class ClienteEntity {

    @Column(name ="email", length = 50, nullable = false)
    private String email;

    
    private PessoaEntity pessoa;

    // -------------------------------------------------------- //

    // Chaves Estrangeiras {

    //Relacionamento 1 - N
    @OneToMany
    private VeiculoEntity veiculo;

    // }

}
