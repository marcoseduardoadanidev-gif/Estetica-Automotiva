package com.example.demo.Entities;

import java.time.LocalDateTime;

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
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "ResultadoChecklist")
public class ItensChecklist {


    private LocalDateTime data;

    //--------------------------------------//

    
    @Id 
    @ManyToOne
    @MapsId ("codigo")
    @JoinColumn(name="codigo")
    private ItemEntity item;

    @Id
    @ManyToOne
    @MapsId("Id")
    @JoinColumn(name="Id")
    private ChecklistEntity checklist;

//status
//observacao


}
