package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Checklists")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ChecklistEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "data", nullable = false)
    private LocalDateTime data_hora;

    @ManyToOne(optional = false)
    @JoinColumn(name = "veiculoCh", nullable = false)
    private VeiculoEntity veiculo;

    @ManyToOne(optional = false)
    @JoinColumn(name = "funcionarioCh", nullable = false)
    private FuncionarioEntity funcionario;

    @OneToOne(mappedBy = "checklist")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private OrdemDeServicoEntity ordemDeServico;

    @OneToMany(mappedBy = "checklist")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<ItensChecklist> itens;

}
