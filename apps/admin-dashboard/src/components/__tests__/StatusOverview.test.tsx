import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StatusOverview from '../StatusOverview'

const defaultMetrics = {
  cpu: 30,
  memory: 50,
  activeUsers: 142,
  errorRate: 1.2,
}

describe('StatusOverview', () => {
  describe('rendering', () => {
    it('renders all 4 status cards', () => {
      render(<StatusOverview metrics={defaultMetrics} />)

      expect(screen.getByTestId('status-card-cpu-auslastung')).toBeInTheDocument()
      expect(screen.getByTestId('status-card-speicher')).toBeInTheDocument()
      expect(screen.getByTestId('status-card-aktive-benutzer')).toBeInTheDocument()
      expect(screen.getByTestId('status-card-fehlerrate')).toBeInTheDocument()
    })

    it('renders the status overview grid container', () => {
      render(<StatusOverview metrics={defaultMetrics} />)

      expect(screen.getByTestId('status-overview')).toBeInTheDocument()
    })
  })

  describe('value display', () => {
    it('displays CPU value with one decimal place and percent sign', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 45.678 }} />)

      expect(screen.getByTestId('status-value-cpu-auslastung')).toHaveTextContent('45.7%')
    })

    it('displays memory value with one decimal place and percent sign', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, memory: 72.1 }} />)

      expect(screen.getByTestId('status-value-speicher')).toHaveTextContent('72.1%')
    })

    it('displays active users as a plain number', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, activeUsers: 142 }} />)

      expect(screen.getByTestId('status-value-aktive-benutzer')).toHaveTextContent('142')
    })

    it('displays error rate with two decimal places and percent sign', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, errorRate: 3.456 }} />)

      expect(screen.getByTestId('status-value-fehlerrate')).toHaveTextContent('3.46%')
    })

    it('displays all correct values simultaneously', () => {
      render(
        <StatusOverview
          metrics={{ cpu: 55.0, memory: 60.0, activeUsers: 200, errorRate: 2.5 }}
        />
      )

      expect(screen.getByTestId('status-value-cpu-auslastung')).toHaveTextContent('55.0%')
      expect(screen.getByTestId('status-value-speicher')).toHaveTextContent('60.0%')
      expect(screen.getByTestId('status-value-aktive-benutzer')).toHaveTextContent('200')
      expect(screen.getByTestId('status-value-fehlerrate')).toHaveTextContent('2.50%')
    })
  })

  describe('CPU accent color logic (threshold = 80)', () => {
    it('applies red color class when CPU is at the threshold (>= 80)', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 80 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#ef4444]/10')
      expect(card.className).toContain('border-[#ef4444]/20')
    })

    it('applies red color class when CPU is above the threshold', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 95 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#ef4444]/10')
    })

    it('applies yellow color class when CPU is between 56 and 79 (>= threshold * 0.7)', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 65 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#eab308]/10')
      expect(card.className).toContain('border-[#eab308]/20')
    })

    it('applies yellow color class at exactly threshold * 0.7 (56)', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 56 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#eab308]/10')
    })

    it('applies green color class when CPU is below threshold * 0.7 (< 56)', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 30 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#22c55e]/10')
      expect(card.className).toContain('border-[#22c55e]/20')
    })

    it('applies green color class when CPU is 0', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 0 }} />)

      const card = screen.getByTestId('status-card-cpu-auslastung')
      expect(card.className).toContain('bg-[#22c55e]/10')
    })

    it('shows the correct value text color when CPU is red', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 90 }} />)

      const value = screen.getByTestId('status-value-cpu-auslastung')
      expect(value.className).toContain('text-[#ef4444]')
    })

    it('shows the correct value text color when CPU is yellow', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 70 }} />)

      const value = screen.getByTestId('status-value-cpu-auslastung')
      expect(value.className).toContain('text-[#eab308]')
    })

    it('shows the correct value text color when CPU is green', () => {
      render(<StatusOverview metrics={{ ...defaultMetrics, cpu: 20 }} />)

      const value = screen.getByTestId('status-value-cpu-auslastung')
      expect(value.className).toContain('text-[#22c55e]')
    })
  })

  describe('icons', () => {
    it('renders an icon inside each status card', () => {
      render(<StatusOverview metrics={defaultMetrics} />)

      const cards = [
        'status-card-cpu-auslastung',
        'status-card-speicher',
        'status-card-aktive-benutzer',
        'status-card-fehlerrate',
      ]

      for (const testId of cards) {
        const card = screen.getByTestId(testId)
        // lucide-react renders SVG elements inside each card
        const svg = card.querySelector('svg')
        expect(svg, `Expected an SVG icon in ${testId}`).not.toBeNull()
      }
    })
  })

  describe('active users card', () => {
    it('always uses orange color regardless of the value', () => {
      const { rerender } = render(
        <StatusOverview metrics={{ ...defaultMetrics, activeUsers: 1 }} />
      )
      expect(
        screen.getByTestId('status-card-aktive-benutzer').className
      ).toContain('bg-[#f97316]/10')

      rerender(
        <StatusOverview metrics={{ ...defaultMetrics, activeUsers: 99999 }} />
      )
      expect(
        screen.getByTestId('status-card-aktive-benutzer').className
      ).toContain('bg-[#f97316]/10')
    })
  })
})
