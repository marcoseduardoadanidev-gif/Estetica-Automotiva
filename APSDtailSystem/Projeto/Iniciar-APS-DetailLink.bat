@echo off
chcp 65001 >nul
title APS Detail - Iniciador
setlocal

rem === Coloque este arquivo na pasta "Projeto" (a que contem APS_Detail_SpringV11 e Front_Grok) ===
set "BACK=%~dp0APS_Detail_SpringV11\APS_Detail_SpringV11\demo"
set "FRONT=%~dp0Front_Grok"
set "URL=http://localhost:5173"

echo.
echo  ==============================
echo    APS Detail - iniciando...
echo  ==============================
echo.

if not exist "%BACK%\pom.xml" goto erro_back
if not exist "%FRONT%\package.json" goto erro_front

where java >nul 2>nul
if errorlevel 1 goto erro_java
where npm >nul 2>nul
if errorlevel 1 goto erro_node

echo  [1/3] Iniciando o back-end (Spring, porta 8090)...
start "APS Detail - Backend (nao feche)" /D "%BACK%" cmd /k mvnw.cmd spring-boot:run

echo  [2/3] Iniciando o front-end (porta 5173)...
echo        Na primeira vez o npm install pode demorar alguns minutos.
start "APS Detail - Frontend (nao feche)" /D "%FRONT%" cmd /k "(if not exist node_modules npm install) & node scripts/with-app-env.mjs npx vite dev --host 0.0.0.0 --port 5173"

echo  [3/3] Aguardando o sistema ficar pronto para abrir o navegador...
powershell -NoProfile -Command "$ok=$false; for($t=0;$t -lt 300;$t+=2){ try{ $c=New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1',5173); $c.Close(); $ok=$true; break }catch{ Start-Sleep 2 } }; if($ok){ Start-Process '%URL%' } else { Write-Host '  O front nao subiu em 5 minutos. Veja a janela APS Detail - Frontend.' }"

echo.
echo  Neste computador:  %URL%
set "MEUIP="
for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "(Get-NetIPConfiguration ^| Where-Object { $_.IPv4DefaultGateway -ne $null -and $_.NetAdapter.Status -eq 'Up' } ^| Select-Object -First 1).IPv4Address.IPAddress"`) do set "MEUIP=%%I"
if defined MEUIP echo  Outros PCs da mesma rede:  http://%MEUIP%:5173
echo  Para encerrar, feche as duas janelas "APS Detail" (Backend e Frontend).
echo  Lembrete: o SQL Server precisa estar ligado e com o banco criado.
echo.
timeout /t 8 >nul
exit /b 0

:erro_back
echo  ERRO: nao encontrei o back-end em:
echo  %BACK%
echo  Coloque este arquivo dentro da pasta "Projeto".
pause
exit /b 1

:erro_front
echo  ERRO: nao encontrei o front-end em:
echo  %FRONT%
echo  Coloque este arquivo dentro da pasta "Projeto".
pause
exit /b 1

:erro_java
echo  ERRO: Java nao encontrado. Instale o JDK 21 e tente de novo.
pause
exit /b 1

:erro_node
echo  ERRO: Node.js/npm nao encontrado. Instale o Node.js (versao LTS) e tente de novo.
pause
exit /b 1
