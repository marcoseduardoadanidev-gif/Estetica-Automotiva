package com.example.demo.Repositories;

import com.example.demo.Model.ItensChecklist;
import com.example.demo.ChavesCompostas.ItensChecklistId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ItensChecklistRepository extends JpaRepository<ItensChecklist, ItensChecklistId>{

}
