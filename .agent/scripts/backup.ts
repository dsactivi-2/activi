#!/usr/bin/env tsx
/**
 * Backup-System mit Rollback-Funktion
 * Behält die letzten 10 Backups, löscht ältere automatisch
 */

import { readdirSync, statSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'fs'
import { join, basename, dirname } from 'path'
import { execSync } from 'child_process'

const PROJECT_ROOT = join(__dirname, '../..')
const BACKUP_DIR = join(PROJECT_ROOT, '.backups')
const MAX_BACKUPS = 10

interface BackupInfo {
  name: string
  timestamp: string
  project: string
  items: string[]
}

// Backup-Items die gesichert werden sollen - Komplette Konfiguration
const BACKUP_ITEMS = [
  // Agent-Konfiguration (komplett)
  '.agent',
  // Admin Dashboard (komplett)
  'apps/admin-dashboard/src',
  'apps/admin-dashboard/prisma',
  'apps/admin-dashboard/package.json',
  'apps/admin-dashboard/tsconfig.json',
  'apps/admin-dashboard/tailwind.config.js',
  'apps/admin-dashboard/next.config.js',
  'apps/admin-dashboard/.env.local',
  'apps/admin-dashboard/.env.example',
  // Root-Konfiguration
  'package.json',
  'tsconfig.json',
  'tailwind.config.js',
  '.gitignore',
  '.env',
  '.env.local',
  '.env.example',
  // Dokumentation
  'docs',
  // Gateway-Konfiguration
  'GATEWAY_ARCHITECTURE.md',
  'GATEWAY_PROTOCOL.md',
  // Scripts
  'scripts',
  // Packages (falls vorhanden)
  'packages',
  // Skills (Root-Level)
  'skills',
]

function log(level: 'info' | 'success' | 'warn' | 'error', message: string) {
  const colors = {
    info: '\x1b[34m[INFO]\x1b[0m',
    success: '\x1b[32m[SUCCESS]\x1b[0m',
    warn: '\x1b[33m[WARN]\x1b[0m',
    error: '\x1b[31m[ERROR]\x1b[0m',
  }
  console.log(`${colors[level]} ${message}`)
}

function createBackup(): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
  const backupName = `backup-${timestamp}`
  const backupPath = join(BACKUP_DIR, backupName)

  log('info', `Erstelle Backup: ${backupName}`)

  mkdirSync(backupPath, { recursive: true })

  // Backup alle Items
  const backedUpItems: string[] = []
  for (const item of BACKUP_ITEMS) {
    const sourcePath = join(PROJECT_ROOT, item)
    if (existsSync(sourcePath)) {
      log('info', `  Backup: ${item}`)
      const targetPath = join(backupPath, basename(item))
      copyRecursive(sourcePath, targetPath)
      backedUpItems.push(item)
    }
  }

  // Erstelle Backup-Info
  const backupInfo: BackupInfo = {
    name: backupName,
    timestamp: new Date().toISOString(),
    project: basename(PROJECT_ROOT),
    items: backedUpItems,
  }

  const infoPath = join(backupPath, '.backup-info.json')
  require('fs').writeFileSync(infoPath, JSON.stringify(backupInfo, null, 2))

  log('success', `Backup erstellt: ${backupPath}`)

  // Bereinige alte Backups
  cleanupOldBackups()

  // Zeige Liste
  listBackups()

  return backupName
}

function copyRecursive(src: string, dest: string): void {
  const stat = statSync(src)
  
  if (stat.isDirectory()) {
    mkdirSync(dest, { recursive: true })
    const entries = readdirSync(src)
    for (const entry of entries) {
      copyRecursive(join(src, entry), join(dest, entry))
    }
  } else {
    copyFileSync(src, dest)
  }
}

function cleanupOldBackups(): void {
  log('info', `Bereinige alte Backups (behält letzten ${MAX_BACKUPS})...`)

  if (!existsSync(BACKUP_DIR)) {
    return
  }

  const backups = readdirSync(BACKUP_DIR)
    .filter(name => name.startsWith('backup-'))
    .map(name => ({
      name,
      path: join(BACKUP_DIR, name),
      mtime: statSync(join(BACKUP_DIR, name)).mtime,
    }))
    .sort((a, b) => b.mtime.getTime() - a.mtime.getTime())

  const toKeep = backups.slice(0, MAX_BACKUPS)
  const toDelete = backups.slice(MAX_BACKUPS)

  let deleted = 0
  for (const backup of toDelete) {
    log('info', `  Lösche altes Backup: ${backup.name}`)
    rmSync(backup.path, { recursive: true, force: true })
    deleted++
  }

  if (deleted > 0) {
    log('success', `${deleted} alte Backups gelöscht`)
  } else {
    log('info', 'Keine alten Backups zum Löschen')
  }
}

function listBackups(): void {
  log('info', 'Verfügbare Backups:')

  if (!existsSync(BACKUP_DIR)) {
    log('warn', 'Keine Backups gefunden')
    return
  }

  const backups = readdirSync(BACKUP_DIR)
    .filter(name => name.startsWith('backup-'))
    .map(name => ({
      name,
      path: join(BACKUP_DIR, name),
      mtime: statSync(join(BACKUP_DIR, name)).mtime,
    }))
    .sort((a, b) => b.mtime.getTime() - a.mtime.getTime())

  if (backups.length === 0) {
    log('warn', 'Keine Backups gefunden')
    return
  }

  let count = 1
  for (const backup of backups) {
    const infoPath = join(backup.path, '.backup-info.json')
    if (existsSync(infoPath)) {
      const info: BackupInfo = JSON.parse(require('fs').readFileSync(infoPath, 'utf-8'))
      console.log(`  ${count}. ${backup.name} (${info.timestamp})`)
    } else {
      console.log(`  ${count}. ${backup.name}`)
    }
    count++
  }

  console.log('')
  log('info', `Gesamt: ${backups.length} Backup(s)`)
}

function rollback(backupName: string): void {
  if (!backupName) {
    log('error', 'Backup-Name erforderlich')
    console.log('')
    console.log('Verwendung: backup.ts rollback <backup-name>')
    console.log('')
    listBackups()
    process.exit(1)
  }

  const backupPath = join(BACKUP_DIR, backupName)

  if (!existsSync(backupPath)) {
    log('error', `Backup nicht gefunden: ${backupName}`)
    listBackups()
    process.exit(1)
  }

  log('warn', `⚠️  ROLLBACK: Stelle wieder her von: ${backupName}`)
  
  // Erstelle Sicherheits-Backup vor Rollback
  log('info', 'Erstelle Sicherheits-Backup vor Rollback...')
  const safetyBackup = createBackup()

  log('info', `Stelle wieder her von: ${backupName}`)

  // Lade Backup-Info
  const infoPath = join(backupPath, '.backup-info.json')
  if (existsSync(infoPath)) {
    const info: BackupInfo = JSON.parse(require('fs').readFileSync(infoPath, 'utf-8'))

    for (const item of info.items) {
      const source = join(backupPath, basename(item))
      const target = join(PROJECT_ROOT, item)

      if (existsSync(source)) {
        log('info', `  Wiederherstelle: ${item}`)
        mkdirSync(dirname(target), { recursive: true })
        if (existsSync(target)) {
          rmSync(target, { recursive: true, force: true })
        }
        copyRecursive(source, target)
      }
    }
  } else {
    // Fallback: Stelle alles wieder her
    log('warn', 'Keine Backup-Info gefunden, stelle alles wieder her...')
    const entries = readdirSync(backupPath)
    for (const entry of entries) {
      if (entry !== '.backup-info.json') {
        const source = join(backupPath, entry)
        const target = join(PROJECT_ROOT, entry)
        log('info', `  Wiederherstelle: ${entry}`)
        if (existsSync(target)) {
          rmSync(target, { recursive: true, force: true })
        }
        copyRecursive(source, target)
      }
    }
  }

  log('success', 'Rollback abgeschlossen!')
  log('info', `Sicherheits-Backup erstellt: ${safetyBackup}`)
}

function showBackupInfo(backupName: string): void {
  if (!backupName) {
    log('error', 'Backup-Name erforderlich')
    process.exit(1)
  }

  const backupPath = join(BACKUP_DIR, backupName)
  const infoPath = join(backupPath, '.backup-info.json')

  if (!existsSync(infoPath)) {
    log('error', 'Backup-Info nicht gefunden')
    process.exit(1)
  }

  const info: BackupInfo = JSON.parse(require('fs').readFileSync(infoPath, 'utf-8'))

  console.log('')
  log('info', `Backup-Info: ${backupName}`)
  console.log('')
  console.log(JSON.stringify(info, null, 2))
  console.log('')

  // Zeige Größe
  try {
    const size = execSync(`du -sh "${backupPath}" | cut -f1`, { encoding: 'utf-8' }).trim()
    console.log(`Größe: ${size}`)
  } catch {
    // Ignore
  }
}

// CLI
const command = process.argv[2]

async function main() {
  mkdirSync(BACKUP_DIR, { recursive: true })

  switch (command) {
    case 'create':
      createBackup()
      break
    case 'list':
      listBackups()
      break
    case 'rollback':
      rollback(process.argv[3])
      break
    case 'info':
      showBackupInfo(process.argv[3])
      break
    case 'cleanup':
      cleanupOldBackups()
      break
    default:
      console.log('Verwendung: backup.ts [create|list|rollback|info|cleanup] [backup-name]')
      console.log('')
      console.log('Befehle:')
      console.log('  create              - Erstelle neues Backup')
      console.log('  list                - Zeige Backup-Liste')
      console.log('  rollback <name>     - Stelle Backup wieder her')
      console.log('  info <name>         - Zeige Backup-Info')
      console.log('  cleanup             - Bereinige alte Backups')
      process.exit(1)
  }
}

main().catch(error => {
  log('error', error.message)
  process.exit(1)
})
