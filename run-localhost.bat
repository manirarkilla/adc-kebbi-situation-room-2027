@echo off
title ADC Kebbi State Situation Room (2027)
echo Starting ADC Kebbi State Situation Room...
powershell -ExecutionPolicy Bypass -NoProfile -File "%~dp0server.ps1"
if %ERRORLEVEL% NEQ 0 (
    start "" "%~dp0standalone.html"
)
pause
