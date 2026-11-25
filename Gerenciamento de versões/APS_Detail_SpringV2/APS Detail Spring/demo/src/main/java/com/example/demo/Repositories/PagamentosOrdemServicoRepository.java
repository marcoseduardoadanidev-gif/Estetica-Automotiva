package com.example.demo.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.ChavesCompostas.PagamentosOrdemServicoId;
import com.example.demo.Model.PagamentosOrdemServico;

public interface PagamentosOrdemServicoRepository
            extends JpaRepository<PagamentosOrdemServico, PagamentosOrdemServicoId> {

}
