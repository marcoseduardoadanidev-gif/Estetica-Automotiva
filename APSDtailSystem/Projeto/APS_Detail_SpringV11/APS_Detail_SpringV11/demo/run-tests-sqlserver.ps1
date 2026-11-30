# Roda a suite de testes contra o SQL Server REAL (em vez do H2 em memoria).
# Uso (PowerShell, dentro da pasta demo):
#   .\run-tests-sqlserver.ps1                                   # todos os testes
#   .\run-tests-sqlserver.ps1 -Test ServicosOsControllerTest    # um teste so
#   .\run-tests-sqlserver.ps1 -Database APS_Detail_Teste        # outro banco
#
# Os testes sao @Transactional e fazem rollback no fim de cada metodo, entao
# nenhum dado de teste deve ficar gravado. ddl-auto fica em "none": o banco
# precisa existir (veja src/main/resources/db/Estetica_Automotiva_v4.sql, rodado uma vez no SSMS).
param(
    [string]$Server   = "LAPTOP-E2L6L2RF",
    [string]$Database = "APS_Detail_EsteticaAutomotiva",
    [string]$User     = "aluno",
    [string]$Password = "dba",
    [string]$Test     = ""
)

$env:SPRING_DATASOURCE_URL = "jdbc:sqlserver://${Server}:1433;databaseName=${Database};encrypt=true;trustServerCertificate=true;"
$env:SPRING_DATASOURCE_DRIVER_CLASS_NAME = "com.microsoft.sqlserver.jdbc.SQLServerDriver"
$env:SPRING_DATASOURCE_USERNAME = $User
$env:SPRING_DATASOURCE_PASSWORD = $Password
$env:SPRING_JPA_HIBERNATE_DDL_AUTO = "none"   # NUNCA create-drop em banco real
$env:SPRING_JPA_SHOW_SQL = "false"

# Localiza a pasta do projeto: sobe a partir da pasta do script ate achar o mvnw.cmd
# (tambem olha numa subpasta "demo"). Assim funciona mesmo se o script estiver em outro lugar.
$dir = $PSScriptRoot
$projeto = $null
while ($dir) {
    if (Test-Path (Join-Path $dir "mvnw.cmd")) { $projeto = $dir; break }
    if (Test-Path (Join-Path $dir "demo\mvnw.cmd")) { $projeto = Join-Path $dir "demo"; break }
    $dir = Split-Path $dir -Parent
}
if (-not $projeto) {
    Write-Host "mvnw.cmd nao encontrado. Coloque este script na pasta 'demo' (onde fica o pom.xml)." -ForegroundColor Red
    exit 1
}
Set-Location -Path $projeto
Write-Host "Projeto: $projeto"

# Se o JAVA_HOME nao estiver definido neste terminal, usa o JDK 21 instalado.
if (-not $env:JAVA_HOME) {
    $jdk = "C:\Program Files\Eclipse Adoptium\jdk-21.0.12.101-hotspot"
    if (Test-Path $jdk) { $env:JAVA_HOME = $jdk }
}

$mvnw = Join-Path $projeto "mvnw.cmd"
if ($Test -ne "") { & $mvnw clean test "-Dtest=$Test" }
else              { & $mvnw clean test }
