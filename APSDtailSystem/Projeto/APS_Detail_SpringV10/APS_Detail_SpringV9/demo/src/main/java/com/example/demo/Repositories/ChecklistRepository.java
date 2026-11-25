package com.example.demo.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.Model.ChecklistEntity;

public interface ChecklistRepository extends JpaRepository<ChecklistEntity, Long> {

    // -------------------------- PROCEDURE -------------------------
    // sp_CriarChecklist nao devolve result set, por isso @Modifying (executeUpdate)
    @Modifying
    @Query(value = "exec sp_CriarChecklist @veiculoCh = :veiculoCh, @funcionarioCh = :funcionarioCh",
            nativeQuery = true)
    void chamarSpCriarChecklist(@Param("veiculoCh") String veiculoCh,
                                @Param("funcionarioCh") Integer funcionarioCh);
}
