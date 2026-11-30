package com.example.demo.Model;

import com.example.demo.ChavesCompostas.ItensChecklistId;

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
@Table(name = "ItensChecklist")
@IdClass(ItensChecklistId.class)
@Data
@NoArgsConstructor
public class ItensChecklist {

    @Column(name = "status", nullable = false)
    private Integer status;

    @Column(name = "obs", length = 100)
    private String observacao;

    @Column(name = "qtd", nullable = false)
    private Long qtd;

    @Id
    @ManyToOne
    @JoinColumn(name = "checklistCod")
    private ChecklistEntity checklist;

    @Id
    @ManyToOne
    @JoinColumn(name = "itemCod")
    private ItemEntity item;
}
