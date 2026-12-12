@echo off
title Escrutinio Mesa Electoral (OFICIAL)
echo ========================================================
echo  Abriendo version OFICIAL con Microsoft Edge...
echo ========================================================

:: 1. Intentar con ruta tipica de Edge
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%~dp0oficial.html"
    exit
)
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "%~dp0oficial.html"
    exit
)

:: 2. Comando directo de Edge
start msedge "%~dp0oficial.html"
exit
