@echo off
REM Windows Batch-Wrapper für PowerShell Install-Script
REM Verwendung: install-agent-universal.bat <skill-name> [source]

setlocal

set "SCRIPT_DIR=%~dp0"
set "SKILL_NAME=%~1"
set "SOURCE=%~2"

if "%SKILL_NAME%"=="" (
    echo [ERROR] Skill-Name erforderlich
    echo Verwendung: install-agent-universal.bat ^<skill-name^> [source]
    exit /b 1
)

if "%SOURCE%"=="" set SOURCE=openclaw-repo

REM Prüfe ob PowerShell verfügbar ist
where powershell.exe >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] PowerShell ist nicht verfügbar
    echo Bitte installieren Sie PowerShell oder verwenden Sie install-agent-universal.ps1 direkt
    exit /b 1
)

REM Führe PowerShell-Script aus
powershell.exe -ExecutionPolicy Bypass -File "%SCRIPT_DIR%install-agent-universal.ps1" -SkillName "%SKILL_NAME%" -Source "%SOURCE%"

endlocal
