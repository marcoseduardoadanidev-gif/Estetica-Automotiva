package com.example.demo.Model;
import com.example.demo.ChavesCompostas.PagamentosOrdemServicoId;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "PagamentosOS")
@IdClass(PagamentosOrdemServicoId.class)
public class PagamentosOrdemServico {


    @Column(name= "status", nullable=false)
    private Integer status;

    @Column(name="valor", nullable=false)
    private Double valor;

    @Column(name="data", nullable=false)
    private LocalDateTime data;


    // ---------------------------------------------------------------------- //

    @Id
    @ManyToOne
    @JoinColumn (name="osCod")
    private OrdemDeServicoEntity ordemServico;

    @Id
    @ManyToOne
    @JoinColumn (name="pagamentoCod")
    private PagamentoEntity pagamento;

}
