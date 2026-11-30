package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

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
import java.util.List;

@Entity
@Table(name="CategoriaClientes")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class CategoriaClienteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="codigo", nullable = false)
    private Integer codigo;

    @Column(name="descricao", length = 50, nullable = false)
    private String descricao;

    // --------------------------------------------------- //

    @OneToMany(mappedBy="categoriaCliente")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<ClienteEntity> cliente;
}
