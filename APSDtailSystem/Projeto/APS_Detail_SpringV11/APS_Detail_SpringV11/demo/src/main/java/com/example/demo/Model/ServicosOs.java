package com.example.demo.Model;

import java.math.BigDecimal;

import com.example.demo.ChavesCompostas.ServicosOsId;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "ServicosOS")
@IdClass(ServicosOsId.class)
@Data
@NoArgsConstructor
public class ServicosOs {

    @Column(name = "qtd", nullable = false)
    private Long qtd;

    @Column(name = "valorAplicado", precision = 10, scale = 2, nullable = false)
    private BigDecimal valorPraticado;

    @Id
    @ManyToOne
    @JoinColumn(name = "servicoCod")
    private ServicoEntity servico;

    @Id
    @ManyToOne
    @JoinColumn(name = "osCod")
    private OrdemDeServicoEntity ordemServico;
}