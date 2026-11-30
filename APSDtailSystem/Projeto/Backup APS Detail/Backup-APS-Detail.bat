@echo off
chcp 65001 >nul
title APS Detail - Backup do banco
setlocal

rem ===== CONFIGURE AQUI =====
set "SERVIDOR=LAPTOP-E2L6L2RF"
set "BANCO=APS_Detail_EsteticaAutomotiva"
set "PASTA=C:\Backups\APS_Detail"
set "DIAS_GUARDAR=14"
rem Opcoes do sqlcmd: -E usa o seu usuario do Windows. -C confia no certificado (necessario nas versoes novas).
rem Se o seu sqlcmd for antigo e reclamar do -C, apague o -C. Para login SQL use: -U aluno -P suasenha
set "OPCOES=-E -C"
rem ==========================

where sqlcmd >nul 2>nul
if errorlevel 1 goto erro_sqlcmd

if not exist "%PASTA%" mkdir "%PASTA%"

for /f %%D in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "DATA=%%D"
set "ARQUIVO=%PASTA%\%BANCO%_%DATA%.bak"

echo.
echo  Fazendo backup de %BANCO% em:
echo  %ARQUIVO%
echo.

sqlcmd -S "%SERVIDOR%" %OPCOES% -b -Q "BACKUP DATABASE [%BANCO%] TO DISK = N'%ARQUIVO%' WITH INIT, CHECKSUM, NAME = N'APS Detail backup'"
if errorlevel 1 goto erro_backup

echo.
echo  Backup concluido com sucesso.

rem Apaga backups mais antigos que %DIAS_GUARDAR% dias
forfiles /p "%PASTA%" /m "%BANCO%_*.bak" /d -%DIAS_GUARDAR% /c "cmd /c del @path" >nul 2>nul

echo [%date% %time%] OK  %ARQUIVO%>>"%PASTA%\backup-log.txt"
if "%1"=="auto" exit /b 0
timeout /t 5 >nul
exit /b 0

:erro_backup
echo.
echo  ERRO ao fazer o backup. Causas comuns:
echo   - Acesso negado (erro 5): de permissao de escrita na pasta para o servico do SQL Server
echo     (por exemplo NT Service\MSSQLSERVER ou NT Service\MSSQL$SQLEXPRESS).
echo   - Login sem permissao: use um usuario com direito de backup (opcao -U/-P em OPCOES).
echo   - Servidor ou nome do banco errados no topo deste arquivo.
echo [%date% %time%] ERRO>>"%PASTA%\backup-log.txt"
if "%1"=="auto" exit /b 1
pause
exit /b 1

:erro_sqlcmd
echo  ERRO: sqlcmd nao encontrado. Instale as "Command Line Utilities" do SQL Server.
if "%1"=="auto" exit /b 1
pause
exit /b 1
