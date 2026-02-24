@echo off
REM Windows Batch-Wrapper für PowerShell Backup-Script
REM Verwendung: backup.bat [create|list|rollback|info|cleanup] [backup-name]

setlocal

set "SCRIPT_DIR=%~dp0"
set "COMMAND=%~1"
set "BACKUP_NAME=%~2"

if "%COMMAND%"=="" set COMMAND=create

REM Prüfe ob PowerShell verfügbar ist
where powershell.exe >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] PowerShell ist nicht verfügbar
    echo Bitte installieren Sie PowerShell oder verwenden Sie backup.ps1 direkt
    exit /b 1
)

REM Führe PowerShell-Script aus
if "%BACKUP_NAME%"=="" (
    powershell.exe -ExecutionPolicy Bypass -File "%SCRIPT_DIR%backup.ps1" -Command %COMMAND%
) else (
    powershell.exe -ExecutionPolicy Bypass -File "%SCRIPT_DIR%backup.ps1" -Command %COMMAND% -BackupName "%BACKUP_NAME%"
)

endlocal
