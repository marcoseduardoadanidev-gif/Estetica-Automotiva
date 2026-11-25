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
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "OrdemServico")
public class OrdemDeServiçoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int codigo;

    @Column(name = "entrada", nullable = false)
    private LocalDateTime entrada;

    @Column(name = "saida", nullable = false)
    private LocalDateTime saida;

    @Column(name = "status", length = 20, nullable = false)
    private String status;

    // ----------------------------------------------------------- //

    // Chaves Estrangeiras {

    // Relacionamento 1 - 1
    @OneToOne
    private ChecklistEntity checklist;

    // Relacionamentos 1 - N
    @ManyToOne
    private FuncionarioEntity funcionario;
    @ManyToOne
    private VeiculoEntity veiculo;

    // Relacionamento N - N
    @ManyToMany
    private ServicoEntity servico;
    @ManyToMany
    private PagamentoEntity pagamento;

    // }
}
