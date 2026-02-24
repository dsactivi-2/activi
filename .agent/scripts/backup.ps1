# Backup-System mit Rollback-Funktion für Windows
# Behält die letzten 10 Backups, löscht ältere automatisch

param(
    [Parameter(Position=0)]
    [ValidateSet("create", "list", "rollback", "info", "cleanup")]
    [string]$Command = "create",
    
    [Parameter(Position=1)]
    [string]$BackupName = ""
)

$ErrorActionPreference = "Stop"

# Pfade ermitteln
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent (Split-Path -Parent $ScriptDir)
$BackupDir = Join-Path $ProjectRoot ".backups"
$MaxBackups = 10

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

# Erstelle Backup-Verzeichnis
if (-not (Test-Path $BackupDir)) {
    New-Item -ItemType Directory -Path $BackupDir -Force | Out-Null
}

# Funktion: Backup erstellen
function Create-Backup {
    $timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $backupName = "backup-$timestamp"
    $backupPath = Join-Path $BackupDir $backupName
    
    Write-Info "Erstelle Backup: $backupName"
    
    New-Item -ItemType Directory -Path $backupPath -Force | Out-Null
    
    # Backup-Inhalte - Komplette Konfiguration
    $backupItems = @(
        ".agent",
        "apps/admin-dashboard/src",
        "apps/admin-dashboard/prisma",
        "apps/admin-dashboard/package.json",
        "apps/admin-dashboard/tsconfig.json",
        "apps/admin-dashboard/tailwind.config.js",
        "apps/admin-dashboard/next.config.js",
        "apps/admin-dashboard/.env.local",
        "apps/admin-dashboard/.env.example",
        "package.json",
        "tsconfig.json",
        "tailwind.config.js",
        ".gitignore",
        ".env",
        ".env.local",
        ".env.example",
        "docs",
        "GATEWAY_ARCHITECTURE.md",
        "GATEWAY_PROTOCOL.md",
        "scripts",
        "packages",
        "skills"
    )
    
    foreach ($item in $backupItems) {
        $sourcePath = Join-Path $ProjectRoot $item
        if (Test-Path $sourcePath) {
            Write-Info "  Backup: $item"
            $destPath = Join-Path $backupPath (Split-Path -Leaf $item)
            
            if (Test-Path -Path $sourcePath -PathType Container) {
                Copy-Item -Path $sourcePath -Destination $destPath -Recurse -Force -ErrorAction SilentlyContinue
            } else {
                $destDir = Split-Path -Parent $destPath
                if (-not (Test-Path $destDir)) {
                    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
                }
                Copy-Item -Path $sourcePath -Destination $destPath -Force -ErrorAction SilentlyContinue
            }
        }
    }
    
    # Erstelle Backup-Metadaten
    $backupInfo = @{
        name = $backupName
        timestamp = (Get-Date -Format "yyyy-MM-ddTHH:mm:ssZ")
        project = Split-Path -Leaf $ProjectRoot
        items = $backupItems
    }
    
    $backupInfo | ConvertTo-Json -Depth 10 | Out-File -FilePath (Join-Path $backupPath ".backup-info.json") -Encoding UTF8
    
    Write-Success "Backup erstellt: $backupPath"
    
    # Bereinige alte Backups
    Cleanup-OldBackups
    
    # Zeige Backup-Liste
    List-Backups
    
    return $backupName
}

# Funktion: Alte Backups bereinigen
function Cleanup-OldBackups {
    Write-Info "Bereinige alte Backups (behält letzten $MaxBackups)..."
    
    $allBackups = Get-ChildItem -Path $BackupDir -Directory -Filter "backup-*" | 
        Sort-Object LastWriteTime -Descending
    
    if ($allBackups.Count -le $MaxBackups) {
        Write-Info "Keine alten Backups zum Löschen"
        return
    }
    
    $backupsToKeep = $allBackups | Select-Object -First $MaxBackups
    $backupsToDelete = $allBackups | Select-Object -Skip $MaxBackups
    
    $deleted = 0
    foreach ($backup in $backupsToDelete) {
        Write-Info "  Lösche altes Backup: $($backup.Name)"
        Remove-Item -Path $backup.FullName -Recurse -Force
        $deleted++
    }
    
    if ($deleted -gt 0) {
        Write-Success "$deleted alte Backups gelöscht"
    } else {
        Write-Info "Keine alten Backups zum Löschen"
    }
}

# Funktion: Backup-Liste anzeigen
function List-Backups {
    Write-Info "Verfügbare Backups:"
    
    $backups = Get-ChildItem -Path $BackupDir -Directory -Filter "backup-*" | 
        Sort-Object LastWriteTime -Descending
    
    if ($backups.Count -eq 0) {
        Write-Warn "Keine Backups gefunden"
        return
    }
    
    $count = 1
    foreach ($backup in $backups) {
        $infoFile = Join-Path $backup.FullName ".backup-info.json"
        
        if (Test-Path $infoFile) {
            try {
                $info = Get-Content $infoFile | ConvertFrom-Json
                $timestamp = $info.timestamp
                Write-Host "  $count. $($backup.Name) ($timestamp)"
            } catch {
                Write-Host "  $count. $($backup.Name)"
            }
        } else {
            Write-Host "  $count. $($backup.Name)"
        }
        
        $count++
    }
    
    Write-Host ""
    Write-Info "Gesamt: $($backups.Count) Backup(s)"
}

# Funktion: Rollback durchführen
function Rollback-Backup {
    param([string]$BackupName)
    
    if ([string]::IsNullOrEmpty($BackupName)) {
        Write-Error "Backup-Name erforderlich"
        Write-Host ""
        Write-Host "Verwendung: .\backup.ps1 rollback <backup-name>"
        Write-Host ""
        List-Backups
        exit 1
    }
    
    $backupPath = Join-Path $BackupDir $BackupName
    
    if (-not (Test-Path $backupPath)) {
        Write-Error "Backup nicht gefunden: $BackupName"
        List-Backups
        exit 1
    }
    
    Write-Warn "⚠️  ROLLBACK: Stelle wieder her von: $BackupName"
    $confirm = Read-Host "Fortfahren? (yes/no)"
    
    if ($confirm -ne "yes") {
        Write-Info "Rollback abgebrochen"
        exit 0
    }
    
    # Erstelle Sicherheits-Backup vor Rollback
    Write-Info "Erstelle Sicherheits-Backup vor Rollback..."
    $safetyBackup = Create-Backup
    
    Write-Info "Stelle wieder her von: $BackupName"
    
    # Stelle alle Items wieder her
    $infoFile = Join-Path $backupPath ".backup-info.json"
    if (Test-Path $infoFile) {
        $info = Get-Content $infoFile | ConvertFrom-Json
        
        foreach ($item in $info.items) {
            $source = Join-Path $backupPath (Split-Path -Leaf $item)
            $target = Join-Path $ProjectRoot $item
            
            if (Test-Path $source) {
                Write-Info "  Wiederherstelle: $item"
                
                $targetDir = Split-Path -Parent $target
                if (-not (Test-Path $targetDir)) {
                    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
                }
                
                if (Test-Path $target) {
                    Remove-Item -Path $target -Recurse -Force
                }
                
                if (Test-Path -Path $source -PathType Container) {
                    Copy-Item -Path $source -Destination $target -Recurse -Force
                } else {
                    Copy-Item -Path $source -Destination $target -Force
                }
            }
        }
    } else {
        # Fallback: Stelle alles wieder her
        Write-Warn "Keine Backup-Info gefunden, stelle alles wieder her..."
        Get-ChildItem -Path $backupPath | ForEach-Object {
            if ($_.Name -ne ".backup-info.json") {
                Write-Info "  Wiederherstelle: $($_.Name)"
                $target = Join-Path $ProjectRoot $_.Name
                
                if (Test-Path $target) {
                    Remove-Item -Path $target -Recurse -Force
                }
                
                Copy-Item -Path $_.FullName -Destination $target -Recurse -Force
            }
        }
    }
    
    Write-Success "Rollback abgeschlossen!"
    Write-Info "Sicherheits-Backup erstellt: $safetyBackup"
}

# Funktion: Backup-Info anzeigen
function Show-BackupInfo {
    param([string]$BackupName)
    
    if ([string]::IsNullOrEmpty($BackupName)) {
        Write-Error "Backup-Name erforderlich"
        exit 1
    }
    
    $backupPath = Join-Path $BackupDir $BackupName
    $infoFile = Join-Path $backupPath ".backup-info.json"
    
    if (-not (Test-Path $infoFile)) {
        Write-Error "Backup-Info nicht gefunden"
        exit 1
    }
    
    Write-Host ""
    Write-Info "Backup-Info: $BackupName"
    Write-Host ""
    Get-Content $infoFile | ConvertFrom-Json | ConvertTo-Json -Depth 10
    Write-Host ""
    
    # Zeige Größe
    $size = (Get-ChildItem -Path $backupPath -Recurse | 
        Measure-Object -Property Length -Sum).Sum
    $sizeMB = [math]::Round($size / 1MB, 2)
    Write-Host "Größe: $sizeMB MB"
}

# Haupt-Logik
switch ($Command) {
    "create" {
        Create-Backup
    }
    "list" {
        List-Backups
    }
    "rollback" {
        Rollback-Backup -BackupName $BackupName
    }
    "info" {
        Show-BackupInfo -BackupName $BackupName
    }
    "cleanup" {
        Cleanup-OldBackups
    }
    default {
        Write-Host "Verwendung: .\backup.ps1 [create|list|rollback|info|cleanup] [backup-name]"
        Write-Host ""
        Write-Host "Befehle:"
        Write-Host "  create              - Erstelle neues Backup"
        Write-Host "  list                - Zeige Backup-Liste"
        Write-Host "  rollback <name>     - Stelle Backup wieder her"
        Write-Host "  info <name>         - Zeige Backup-Info"
        Write-Host "  cleanup             - Bereinige alte Backups"
        exit 1
    }
}
