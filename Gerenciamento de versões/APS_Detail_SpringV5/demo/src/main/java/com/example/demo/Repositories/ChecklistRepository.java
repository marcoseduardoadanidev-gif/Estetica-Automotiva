package com.example.demo.Repositories;

import com.example.demo.Model.ChecklistEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChecklistRepository extends JpaRepository<ChecklistEntity, Long> {

}
