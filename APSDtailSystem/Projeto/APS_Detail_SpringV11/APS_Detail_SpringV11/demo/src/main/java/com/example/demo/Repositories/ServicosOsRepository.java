package com.example.demo.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.ChavesCompostas.ServicosOsId;
import com.example.demo.Model.ServicosOs;

public interface ServicosOsRepository extends JpaRepository<ServicosOs, ServicosOsId>{


}
