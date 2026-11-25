# Testa os endpoints de VIEWS, PROCEDURES e FUNCTIONS com a aplicacao rodando.
#
# Passo a passo (PowerShell):
#   1) Terminal 1, pasta demo:   .\mvnw.cmd spring-boot:run
#   2) Terminal 2, pasta demo:   .\testar-endpoints.ps1
#
# Opcoes:
#   .\testar-endpoints.ps1 -Detalhado                 # mostra o corpo de cada resposta
#   .\testar-endpoints.ps1 -Finalizar                 # tambem testa sp_FinalizarOS (ALTERA a OS 10)
#   .\testar-endpoints.ps1 -Finalizar -OsParaFinalizar 9
#   .\testar-endpoints.ps1 -BaseUrl http://localhost:8081
#
# Pre-requisitos:
#   - Rodou o ajustes_procedures_v5.sql no SSMS (senao os testes de erro e o de finalizar falham).
#   - Os valores esperados das funcoes assumem os dados de exemplo do Estetica_Automotiva_v4.sql.
#
# Os testes de procedures GRAVAM dados novos (1 cliente, 1 veiculo e 1 checklist por execucao).
# CPF e placa sao gerados aleatoriamente, entao pode rodar quantas vezes quiser.
param(
    [string]$BaseUrl = "http://localhost:8080",
    [switch]$Finalizar,
    [int]$OsParaFinalizar = 10,
    [switch]$Detalhado
)

$script:passou = 0
$script:falhou = 0

function Invoke-Api {
    param([string]$Method, [string]$Path, $Body = $null)
    $params = @{ Uri = "$BaseUrl$Path"; Method = $Method; UseBasicParsing = $true; TimeoutSec = 30 }
    if ($null -ne $Body) {
        $json = $Body | ConvertTo-Json -Compress
        $params.Body = [System.Text.Encoding]::UTF8.GetBytes($json)
        $params.ContentType = "application/json; charset=utf-8"
    }
    try {
        $r = Invoke-WebRequest @params
        $status = [int]$r.StatusCode
        $texto = [System.Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    }
    catch {
        $resp = $_.Exception.Response
        if ($null -eq $resp) { return @{ Status = 0; Body = $_.Exception.Message } }
        $status = [int]$resp.StatusCode
        $texto = ""
        if ($_.ErrorDetails -and $_.ErrorDetails.Message) {
            $texto = $_.ErrorDetails.Message
        }
        else {
            try {
                $sr = New-Object System.IO.StreamReader($resp.GetResponseStream(), [System.Text.Encoding]::UTF8)
                $texto = $sr.ReadToEnd()
            } catch { }
        }
    }
    return @{ Status = $status; Body = $texto }
}

function Check {
    param([string]$Nome, [bool]$Ok, [string]$Detalhe = "")
    if ($Ok) { $script:passou++; Write-Host ("  [PASS] " + $Nome) -ForegroundColor Green }
    else     { $script:falhou++; Write-Host ("  [FAIL] " + $Nome) -ForegroundColor Red }
    if ($Detalhe -ne "" -and ($Detalhado -or -not $Ok)) {
        $d = $Detalhe
        if ($d.Length -gt 220) { $d = $d.Substring(0, 220) + "..." }
        Write-Host ("         " + $d) -ForegroundColor DarkGray
    }
}

# Conta quantas linhas (arrays internos) tem um retorno do tipo [[..],[..]]
function Get-Linhas {
    param([string]$Json)
    $j = $Json.Trim()
    if ($j -eq "" -or $j -eq "[]") { return 0 }
    return ([regex]::Matches($j, '\],\s*\[')).Count + 1
}

# Funcoes escalares voltam como [[id, valor]]; devolve o 2o campo como texto ("null" se nulo)
function Get-Escalar {
    param([string]$Json)
    $j = $Json.Trim() -replace '^\[\[', '' -replace '\]\]$', ''
    $partes = $j -split ','
    if ($partes.Count -lt 2) { return "" }
    return $partes[1].Trim()
}

function Igual-Numero {
    param([string]$Texto, [decimal]$Esperado)
    $n = [decimal]0
    $ok = [decimal]::TryParse($Texto, [System.Globalization.NumberStyles]::Any,
                              [System.Globalization.CultureInfo]::InvariantCulture, [ref]$n)
    return ($ok -and $n -eq $Esperado)
}

# ---------------------------------------------------------------- conexao
Write-Host ""
Write-Host "Testando $BaseUrl" -ForegroundColor Cyan
$ping = Invoke-Api "GET" "/Pessoa/view/clientes"
if ($ping.Status -eq 0) {
    Write-Host "Nao consegui conectar em $BaseUrl." -ForegroundColor Red
    Write-Host "Suba a aplicacao antes:  .\mvnw.cmd spring-boot:run" -ForegroundColor Yellow
    Write-Host ("Detalhe: " + $ping.Body) -ForegroundColor DarkGray
    exit 1
}

# ---------------------------------------------------------------- VIEWS
Write-Host ""
Write-Host "== VIEWS ==" -ForegroundColor Cyan

$r = Invoke-Api "GET" "/Pessoa/view/clientes"
Check "vw_Clientes  (200, >= 5 linhas)" ($r.Status -eq 200 -and (Get-Linhas $r.Body) -ge 5) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/OrdemServico/view/detalhadas"
Check "vw_OrdemServicoDetalhadas  (200, >= 10 linhas)" ($r.Status -eq 200 -and (Get-Linhas $r.Body) -ge 10) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/PagamentoOs/view/detalhados"
Check "vw_PagamentosDetalhados  (200, >= 10 linhas)" ($r.Status -eq 200 -and (Get-Linhas $r.Body) -ge 10) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/Veiculo/view/historico"
Check "vw_HistoricoVeiculo  (200, >= 10 linhas)" ($r.Status -eq 200 -and (Get-Linhas $r.Body) -ge 10) ("HTTP " + $r.Status + " | " + $r.Body)

# ---------------------------------------------------------------- FUNCTIONS
Write-Host ""
Write-Host "== FUNCTIONS ==" -ForegroundColor Cyan

$r = Invoke-Api "GET" "/OrdemServico/fn/total/1"
Check "fn_TotalOS(1) = 80" ($r.Status -eq 200 -and (Igual-Numero (Get-Escalar $r.Body) 80)) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/OrdemServico/fn/calc-total/1"
Check "fc_CalcTotalOs(1) = 80" ($r.Status -eq 200 -and (Igual-Numero (Get-Escalar $r.Body) 80)) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/OrdemServico/fn/calc-total/99999"
Check "fc_CalcTotalOs(OS inexistente) = null" ($r.Status -eq 200 -and (Get-Escalar $r.Body) -eq "null") ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/PagamentoOs/fn/total-pago/1"
Check "fc_TotalPagoOs(1) = 80  (pagamento status 2)" ($r.Status -eq 200 -and (Igual-Numero (Get-Escalar $r.Body) 80)) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/PagamentoOs/fn/total-pago/6"
Check "fc_TotalPagoOs(6) = null  (so pagamento pendente)" ($r.Status -eq 200 -and (Get-Escalar $r.Body) -eq "null") ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/Cliente/fn/quantidade-os/6"
Check "fc_QuantidadeOsCliente(6) = 2" ($r.Status -eq 200 -and (Igual-Numero (Get-Escalar $r.Body) 2)) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "GET" "/Cliente/fn/quantidade-os/99999"
Check "fc_QuantidadeOsCliente(inexistente) = 0" ($r.Status -eq 200 -and (Igual-Numero (Get-Escalar $r.Body) 0)) ("HTTP " + $r.Status + " | " + $r.Body)

# ---------------------------------------------------------------- PROCEDURES
Write-Host ""
Write-Host "== PROCEDURES ==" -ForegroundColor Cyan

# dados unicos por execucao
$cpf = "{0:000}.{1:000}.{2:000}-{3:00}" -f (Get-Random -Maximum 1000), (Get-Random -Maximum 1000), (Get-Random -Maximum 1000), (Get-Random -Maximum 100)
$placa = "Z" + (Get-Random -Minimum 100000 -Maximum 999999)

# --- sp_CadastrarCliente
$cliente = @{ nome = "Teste Powershell"; cpf = $cpf; status = 1; fone = "(17) 90000-0000";
              observacao = $null; email = "teste.ps@apsdetail.com"; clienteAvl = 1 }
$r = Invoke-Api "POST" "/Cliente/sp/cadastrar" $cliente
Check "sp_CadastrarCliente  OK (201, observacao nula)  cpf=$cpf" ($r.Status -eq 201) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "POST" "/Cliente/sp/cadastrar" $cliente
Check "sp_CadastrarCliente  CPF duplicado (400 + msg CPF)" ($r.Status -eq 400 -and $r.Body -match "CPF") ("HTTP " + $r.Status + " | " + $r.Body)

$cliente2 = $cliente.Clone(); $cliente2.cpf = "999.888.777-66"; $cliente2.clienteAvl = 999
$r = Invoke-Api "POST" "/Cliente/sp/cadastrar" $cliente2
Check "sp_CadastrarCliente  categoria inexistente (400 + msg Categoria)" ($r.Status -eq 400 -and $r.Body -match "Categoria") ("HTTP " + $r.Status + " | " + $r.Body)

# --- sp_CadastrarVeiculo
$veiculo = @{ placa = $placa; cor = "Preto"; modelo = "Veiculo Teste"; status = 1; veiculoCat = 1; veiculoCli = 6 }
$r = Invoke-Api "POST" "/Veiculo/sp/cadastrar" $veiculo
Check "sp_CadastrarVeiculo  OK (201)  placa=$placa" ($r.Status -eq 201) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "POST" "/Veiculo/sp/cadastrar" $veiculo
Check "sp_CadastrarVeiculo  placa duplicada (400 + msg Placa)" ($r.Status -eq 400 -and $r.Body -match "Placa") ("HTTP " + $r.Status + " | " + $r.Body)

$veiculo2 = $veiculo.Clone(); $veiculo2.placa = "Y" + (Get-Random -Minimum 100000 -Maximum 999999); $veiculo2.veiculoCli = 99999
$r = Invoke-Api "POST" "/Veiculo/sp/cadastrar" $veiculo2
Check "sp_CadastrarVeiculo  cliente inexistente (400 + msg Cliente)" ($r.Status -eq 400 -and $r.Body -match "Cliente") ("HTTP " + $r.Status + " | " + $r.Body)

# --- sp_CriarChecklist
$r = Invoke-Api "POST" "/Checklist/sp/criar" @{ veiculoCh = "ABC1D23"; funcionarioCh = 1 }
Check "sp_CriarChecklist  OK (201)" ($r.Status -eq 201) ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "POST" "/Checklist/sp/criar" @{ veiculoCh = "XXX0X00"; funcionarioCh = 1 }
Check "sp_CriarChecklist  placa inexistente (400 + msg Placa)" ($r.Status -eq 400 -and $r.Body -match "Placa") ("HTTP " + $r.Status + " | " + $r.Body)

$r = Invoke-Api "POST" "/Checklist/sp/criar" @{ veiculoCh = "ABC1D23"; funcionarioCh = 99999 }
Check "sp_CriarChecklist  funcionario inexistente (400 + msg Funcion)" ($r.Status -eq 400 -and $r.Body -match "Funcion") ("HTTP " + $r.Status + " | " + $r.Body)

# --- sp_FinalizarOS (so com -Finalizar, porque altera a OS)
if ($Finalizar) {
    $r = Invoke-Api "PUT" "/OrdemServico/sp/finalizar/$OsParaFinalizar"
    Check "sp_FinalizarOS($OsParaFinalizar)  (200, status = 3, saida preenchida)" `
          ($r.Status -eq 200 -and $r.Body -match ("^\[\[" + $OsParaFinalizar + ",\s*3,")) ("HTTP " + $r.Status + " | " + $r.Body)

    $r = Invoke-Api "PUT" "/OrdemServico/sp/finalizar/99999"
    Check "sp_FinalizarOS(OS inexistente)  (404)" ($r.Status -eq 404) ("HTTP " + $r.Status + " | " + $r.Body)
}
else {
    Write-Host "  [SKIP] sp_FinalizarOS  (altera dados; use -Finalizar para testar)" -ForegroundColor Yellow
}

# ---------------------------------------------------------------- resumo
Write-Host ""
$total = $script:passou + $script:falhou
$cor = "Green"
if ($script:falhou -gt 0) { $cor = "Red" }
Write-Host ("Resultado: {0} de {1} passaram, {2} falharam." -f $script:passou, $total, $script:falhou) -ForegroundColor $cor
if ($script:falhou -gt 0) {
    Write-Host "Dica: rode com -Detalhado e confira se o ajustes_procedures_v5.sql foi executado no SSMS." -ForegroundColor Yellow
    exit 1
}
exit 0
