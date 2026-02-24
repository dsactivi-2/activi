import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import SystemStatus from '../SystemStatus'

const defaultMetrics = {
  uptime: 0,
  disk: 0,
  network: 0,
}

describe('SystemStatus', () => {
  it('renders the system status container', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    expect(screen.getByTestId('system-status')).toBeDefined()
  })

  it('displays formatted uptime for 90061 seconds as "1d 1h 1m"', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, uptime: 90061 }} />)
    const uptimeCard = screen.getByTestId('info-uptime')
    expect(uptimeCard.textContent).toContain('1d 1h 1m')
  })

  it('displays formatted uptime of 0 seconds as "0d 0h 0m"', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, uptime: 0 }} />)
    const uptimeCard = screen.getByTestId('info-uptime')
    expect(uptimeCard.textContent).toContain('0d 0h 0m')
  })

  it('displays formatted uptime for exactly one day as "1d 0h 0m"', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, uptime: 86400 }} />)
    const uptimeCard = screen.getByTestId('info-uptime')
    expect(uptimeCard.textContent).toContain('1d 0h 0m')
  })

  it('displays disk percentage with one decimal place', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, disk: 72.5 }} />)
    const diskCard = screen.getByTestId('info-disk')
    expect(diskCard.textContent).toContain('72.5%')
  })

  it('displays disk percentage rounded to one decimal when given a whole number', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, disk: 50 }} />)
    const diskCard = screen.getByTestId('info-disk')
    expect(diskCard.textContent).toContain('50.0%')
  })

  it('displays network percentage with one decimal place', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, network: 88.3 }} />)
    const networkCard = screen.getByTestId('info-network')
    expect(networkCard.textContent).toContain('88.3%')
  })

  it('displays network percentage rounded to one decimal when given a whole number', () => {
    render(<SystemStatus metrics={{ ...defaultMetrics, network: 100 }} />)
    const networkCard = screen.getByTestId('info-network')
    expect(networkCard.textContent).toContain('100.0%')
  })

  it('renders all 4 service rows', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    expect(screen.getByTestId('service-api-server')).toBeDefined()
    expect(screen.getByTestId('service-datenbank')).toBeDefined()
    expect(screen.getByTestId('service-cache')).toBeDefined()
    expect(screen.getByTestId('service-message-queue')).toBeDefined()
  })

  it('shows correct service name for API Server', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    const row = screen.getByTestId('service-api-server')
    expect(row.textContent).toContain('API Server')
  })

  it('shows correct service name for Datenbank', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    const row = screen.getByTestId('service-datenbank')
    expect(row.textContent).toContain('Datenbank')
  })

  it('shows correct service name for Cache', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    const row = screen.getByTestId('service-cache')
    expect(row.textContent).toContain('Cache')
  })

  it('shows correct service name for Message Queue', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    const row = screen.getByTestId('service-message-queue')
    expect(row.textContent).toContain('Message Queue')
  })

  it('renders the uptime info card', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    expect(screen.getByTestId('info-uptime')).toBeDefined()
  })

  it('renders the disk info card', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    expect(screen.getByTestId('info-disk')).toBeDefined()
  })

  it('renders the network info card', () => {
    render(<SystemStatus metrics={defaultMetrics} />)
    expect(screen.getByTestId('info-network')).toBeDefined()
  })
})
