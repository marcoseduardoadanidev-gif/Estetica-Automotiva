package com.example.demo.Entities;

import org.hibernate.annotations.ManyToAny;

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
@Table(name = "Servicos")
public class ServicoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int codigo;

    @Column(name = "tipo", length = 50, nullable= false)
    private String tipo;

    @Column(name = "valor", nullable = false)
    private double valor;
    


    // Chaves Estrangeiras {
    
    // Relacionamento N - N
    @ManyToMany
    private OrdemDeServiçoEntity OrdemServico;

    // }
}
