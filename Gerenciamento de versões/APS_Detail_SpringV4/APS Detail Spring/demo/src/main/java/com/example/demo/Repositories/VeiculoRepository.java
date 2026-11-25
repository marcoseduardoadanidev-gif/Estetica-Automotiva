package com.example.demo.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.VeiculoEntity;

public interface VeiculoRepository extends JpaRepository<VeiculoEntity, String> {

}
