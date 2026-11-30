package com.example.demo.ChavesCompostas;

import java.io.Serializable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PagamentosOrdemServicoId implements Serializable {
    
    private Long ordemServico;
    private Long pagamento;

}
