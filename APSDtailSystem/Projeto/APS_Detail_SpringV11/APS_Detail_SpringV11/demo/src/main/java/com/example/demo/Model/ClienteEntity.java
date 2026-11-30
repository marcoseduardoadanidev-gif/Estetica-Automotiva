package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrimaryKeyJoinColumn;
import lombok.Data;
import jakarta.persistence.Table;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Clientes")
@PrimaryKeyJoinColumn(name = "clienteId", referencedColumnName = "codigo")
@Data
@NoArgsConstructor
public class ClienteEntity extends PessoaEntity {

    @Column(name = "observacao", length = 100, nullable = true)
    private String observacao;


    // --------------------------------------------------//

    @OneToMany(mappedBy = "cliente")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<VeiculoEntity> veiculos;

    @ManyToOne(optional = false)
    @JoinColumn(name = "clienteAvl", nullable = false)
    private CategoriaClienteEntity categoriaCliente;
}
