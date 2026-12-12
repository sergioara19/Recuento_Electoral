@echo off
title Escrutinio Mesa Electoral (Microsoft Edge)
echo ========================================================
echo  Abriendo Escrutinio Mesa Electoral con Microsoft Edge...
echo ========================================================

:: 1. Abrir con Microsoft Edge directamente
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%~dp0index.html"
    exit
)
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "%~dp0index.html"
    exit
)

:: 2. Comando directo de Edge en Windows
start msedge "%~dp0index.html"
exit
