package com.example.demo.Entities;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "PagamentosOS")
public class PagamentosOrdemServico {


    @Column(name= "status", length= 10, nullable=false)
    private String status;

    @Column(name="valor", nullable=false)
    private double valor;


    // ---------------------------------------------------------------------- //

    @Id 
    @ManyToOne
    @MapsId ("codigoOs")
    @JoinColumn (name="codigo")
    private OrdemDeServiçoEntity OrdemServico;

    @Id 
    @ManyToOne
    @MapsId ("idPagamento")
    @JoinColumn (name="id")
    private PagamentoEntity pagamento;

}
