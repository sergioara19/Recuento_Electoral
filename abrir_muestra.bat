@echo off
title Escrutinio Mesa Electoral (MUESTRA Y PRUEBAS)
echo ========================================================
echo  Abriendo version de PRUEBA / MUESTRA con Microsoft Edge...
echo ========================================================

:: 1. Intentar con ruta tipica de Edge
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%~dp0index.html"
    exit
)
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "%~dp0index.html"
    exit
)

:: 2. Comando directo de Edge
start msedge "%~dp0index.html"
exit
