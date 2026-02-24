# Universal Agent Installer für Windows PowerShell
# Verwendung: Siehe README_WINDOWS_INSTALL.md

param(
    [Parameter(Position=0)]
    [string]$SkillName = "",
    
    [Parameter(Position=1)]
    [string]$Source = "openclaw-repo"
)

$ErrorActionPreference = "Stop"

# Pfade ermitteln
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent (Split-Path -Parent $ScriptDir)
$SkillsDir = Join-Path $ProjectRoot ".agent\skills"
$SourcesFile = Join-Path $ProjectRoot ".agent\skills-sources.json"

# Farben für PowerShell
function Write-Info {
    Write-Host "[INFO] $args" -ForegroundColor Blue
}

function Write-Success {
    Write-Host "[SUCCESS] $args" -ForegroundColor Green
}

function Write-Warn {
    Write-Host "[WARN] $args" -ForegroundColor Yellow
}

function Write-Error {
    Write-Host "[ERROR] $args" -ForegroundColor Red
}

# Prüfe ob jq verfügbar ist (optional, für JSON-Parsing)
$hasJq = $false
try {
    $null = Get-Command jq -ErrorAction Stop
    $hasJq = $true
} catch {
    Write-Warn "jq nicht gefunden, verwende PowerShell JSON-Parsing"
}

# Prüfe ob Sources-Datei existiert
if (-not (Test-Path $SourcesFile)) {
    Write-Error "Sources-Datei nicht gefunden: $SourcesFile"
    exit 1
}

# Lade Sources-Konfiguration
$sourcesConfig = Get-Content $SourcesFile | ConvertFrom-Json

# Parse Arguments
if ([string]::IsNullOrEmpty($SkillName)) {
    Write-Error "Usage: .\install-agent-universal.ps1 <skill-name> [source]"
    Write-Host ""
    Write-Host "Verfügbare Quellen:"
    foreach ($sourceKey in $sourcesConfig.sources.PSObject.Properties.Name) {
        $source = $sourcesConfig.sources.$sourceKey
        Write-Host "  - $sourceKey : $($source.name)"
    }
    exit 1
}

# Erstelle Skills-Verzeichnis falls nicht vorhanden
if (-not (Test-Path $SkillsDir)) {
    New-Item -ItemType Directory -Path $SkillsDir -Force | Out-Null
}

# Funktion: Backup erstellen
function Backup-Existing {
    param([string]$SkillPath)
    
    if (Test-Path $SkillPath) {
        $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
        $backupDir = Join-Path $ProjectRoot ".agent\skills-backup\$timestamp"
        New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
        Write-Info "Erstelle Backup von existierendem Skill..."
        Copy-Item -Path $SkillPath -Destination $backupDir -Recurse -Force
        Write-Success "Backup erstellt: $backupDir\$SkillName"
    }
}

# Funktion: Skill von GitHub Directory herunterladen
function Download-FromGitHubDirectory {
    param([string]$SourceKey)
    
    $source = $sourcesConfig.sources.$SourceKey
    if (-not $source) {
        Write-Error "Quelle nicht gefunden: $SourceKey"
        return $false
    }
    
    $baseUrl = $source.baseUrl
    $skillUrl = "$baseUrl/$SkillName/SKILL.md"
    
    Write-Info "Lade Skill von: $skillUrl"
    
    try {
        # PowerShell-kompatibler Download
        $response = Invoke-WebRequest -Uri $skillUrl -UseBasicParsing -ErrorAction Stop
        
        $skillDir = Join-Path $SkillsDir $SkillName
        New-Item -ItemType Directory -Path $skillDir -Force | Out-Null
        
        $skillFile = Join-Path $skillDir "SKILL.md"
        $response.Content | Out-File -FilePath $skillFile -Encoding UTF8 -NoNewline
        
        Write-Success "Skill erfolgreich heruntergeladen!"
        return $true
    } catch {
        Write-Error "Fehler beim Herunterladen: $($_.Exception.Message)"
        return $false
    }
}

# Haupt-Logik
Write-Info "Installiere Skill: $SkillName"
Write-Info "Quelle: $Source"

# Prüfe ob Skill bereits existiert
$skillPath = Join-Path $SkillsDir $SkillName
if (Test-Path $skillPath) {
    $overwrite = $sourcesConfig.install.overwriteExisting
    if ($overwrite) {
        Backup-Existing -SkillPath $skillPath
        Remove-Item -Path $skillPath -Recurse -Force
    } else {
        Write-Error "Skill existiert bereits: $skillPath"
        Write-Info "Lösche manuell oder setze 'install.overwriteExisting: true' in skills-sources.json"
        exit 1
    }
}

# Prüfe ob Quelle existiert
if (-not $sourcesConfig.sources.$Source) {
    Write-Error "Quelle nicht gefunden: $Source"
    exit 1
}

# Prüfe ob Quelle aktiviert ist
$sourceConfig = $sourcesConfig.sources.$Source
if (-not $sourceConfig.enabled) {
    Write-Error "Quelle ist deaktiviert: $Source"
    exit 1
}

# Backup erstellen falls aktiviert
if ($sourcesConfig.install.autoBackup) {
    Backup-Existing -SkillPath $skillPath
}

# Lade Skill basierend auf Quelle
$sourceType = $sourceConfig.type

switch ($sourceType) {
    "github-directory" {
        if (Download-FromGitHubDirectory -SourceKey $Source) {
            Write-Success "Skill erfolgreich installiert!"
            Write-Host ""
            Write-Info "Skill-Pfad: $skillPath\SKILL.md"
            exit 0
        } else {
            Write-Error "Installation fehlgeschlagen"
            exit 1
        }
    }
    default {
        Write-Error "Unbekannter Source-Typ: $sourceType"
        exit 1
    }
}
