package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Veiculos")
@Data
@NoArgsConstructor
public class VeiculoEntity {

    @Id
    @Column(name = "placa", length = 7, nullable = false)
    private String placa;

    @Column(name = "modelo", length = 40, nullable = false)
    private String modelo;

    @Column(name = "cor", length = 20, nullable = false)
    private String cor;

    @Column(name = "status", nullable = false)
    private Integer status;

    @ManyToOne(optional = false)
    @JoinColumn(name = "veiculoCat", nullable = false)
    private CategoriaEntity categoria;

    @ManyToOne(optional = false)
    @JoinColumn(name = "veiculoCli", nullable = false)
    private ClienteEntity cliente;

    @OneToMany(mappedBy = "veiculo")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude

    private List<ChecklistEntity> checklists;
}