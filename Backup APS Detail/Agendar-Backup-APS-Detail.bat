@echo off
chcp 65001 >nul
title APS Detail - Agendar backup diario
setlocal

rem ===== CONFIGURE AQUI =====
set "HORA=20:40"
rem ==========================

if not exist "%~dp0Backup-APS-Detail.bat" goto erro_arquivo

echo.
echo  Criando a tarefa "APS Detail Backup" todo dia as %HORA% ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$a=New-ScheduledTaskAction -Execute '%~dp0Backup-APS-Detail.bat' -Argument 'auto'; $t=New-ScheduledTaskTrigger -Daily -At '%HORA%'; $s=New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries; Register-ScheduledTask -TaskName 'APS Detail Backup' -Action $a -Trigger $t -Settings $s -Force | Out-Null"
if errorlevel 1 goto erro_tarefa

echo.
echo  Pronto! O backup vai rodar todo dia as %HORA%.
echo  Se o computador estiver desligado nessa hora, roda assim que ligar.
echo  Para testar agora, rode no cmd:  schtasks /run /tn "APS Detail Backup"
echo  Para mudar o horario, edite HORA no topo deste arquivo e rode de novo.
echo.
pause
exit /b 0

:erro_arquivo
echo  ERRO: coloque este arquivo na mesma pasta do Backup-APS-Detail.bat.
pause
exit /b 1

:erro_tarefa
echo  ERRO ao criar a tarefa. Tente clicar com o botao direito e "Executar como administrador".
pause
exit /b 1
