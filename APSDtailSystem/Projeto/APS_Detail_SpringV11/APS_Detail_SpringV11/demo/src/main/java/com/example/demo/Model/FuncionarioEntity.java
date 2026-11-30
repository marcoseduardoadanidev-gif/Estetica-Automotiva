package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrimaryKeyJoinColumn;
import lombok.Data;
import jakarta.persistence.Table;
import lombok.NoArgsConstructor;
import jakarta.persistence.Column;

@Entity
@Table(name = "Funcionarios")
@PrimaryKeyJoinColumn(name = "funcionarioId", referencedColumnName = "codigo")
@Data
@NoArgsConstructor
public class FuncionarioEntity extends PessoaEntity {

    @Column(name="salario", nullable = false)
    private Double salario;
    @Column(name = "cargo", length = 20, nullable = false)
    private String cargo = "FUNCIONARIO";

    @OneToMany(mappedBy = "funcionario")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<ChecklistEntity> checklists;

    @OneToMany(mappedBy = "funcionario")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<OrdemDeServicoEntity> ordens;
}
