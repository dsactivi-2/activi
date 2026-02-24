import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import ActivityLog from '../ActivityLog'

describe('ActivityLog', () => {
  it('renders the activity log container', () => {
    render(<ActivityLog />)
    expect(screen.getByTestId('activity-log')).toBeDefined()
  })

  it('renders the log container', () => {
    render(<ActivityLog />)
    expect(screen.getByTestId('log-container')).toBeDefined()
  })

  it('renders all 4 log entries after mount', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-1')).toBeDefined()
      expect(screen.getByTestId('log-entry-2')).toBeDefined()
      expect(screen.getByTestId('log-entry-3')).toBeDefined()
      expect(screen.getByTestId('log-entry-4')).toBeDefined()
    })
  })

  it('displays the "System gestartet" message', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-1').textContent).toContain('System gestartet')
    })
  })

  it('displays the "Backup erfolgreich abgeschlossen" message', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-2').textContent).toContain('Backup erfolgreich abgeschlossen')
    })
  })

  it('displays the "Hohe CPU-Auslastung erkannt" message', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-3').textContent).toContain('Hohe CPU-Auslastung erkannt')
    })
  })

  it('displays the "Neuer Benutzer registriert" message', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-4').textContent).toContain('Neuer Benutzer registriert')
    })
  })

  it('displays the correct source for entry 1 (System)', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-1').textContent).toContain('System')
    })
  })

  it('displays the correct source for entry 2 (Backup Service)', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-2').textContent).toContain('Backup Service')
    })
  })

  it('displays the correct source for entry 3 (Monitoring)', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-3').textContent).toContain('Monitoring')
    })
  })

  it('displays the correct source for entry 4 (Auth Service)', async () => {
    render(<ActivityLog />)
    await waitFor(() => {
      expect(screen.getByTestId('log-entry-4').textContent).toContain('Auth Service')
    })
  })

  it('shows the "Live" indicator text', () => {
    render(<ActivityLog />)
    expect(screen.getByText('Live')).toBeDefined()
  })

  it('shows the "Aktivitäts-Log" heading', () => {
    render(<ActivityLog />)
    expect(screen.getByText('Aktivitäts-Log')).toBeDefined()
  })
})
