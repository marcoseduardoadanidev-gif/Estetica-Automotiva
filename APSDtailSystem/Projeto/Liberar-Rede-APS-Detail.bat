@echo off
chcp 65001 >nul
title APS Detail - Liberar acesso pela rede

net session >nul 2>&1
if errorlevel 1 goto elevar

echo.
echo  Liberando as portas 5173 (front) e 8090 (Spring) no Firewall do Windows...
netsh advfirewall firewall delete rule name="APS Detail 5173" >nul 2>&1
netsh advfirewall firewall delete rule name="APS Detail 8090" >nul 2>&1
netsh advfirewall firewall add rule name="APS Detail 5173" dir=in action=allow protocol=TCP localport=5173 profile=any >nul
netsh advfirewall firewall add rule name="APS Detail 8090" dir=in action=allow protocol=TCP localport=8090 profile=any >nul
echo.
echo  Pronto. Agora rode o Iniciar-APS-Detail.bat.
echo  (Para remover as regras depois:
echo   netsh advfirewall firewall delete rule name="APS Detail 5173"
echo   netsh advfirewall firewall delete rule name="APS Detail 8090")
echo.
pause
exit /b 0

:elevar
echo  Pedindo permissao de administrador...
powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
exit /b 0
