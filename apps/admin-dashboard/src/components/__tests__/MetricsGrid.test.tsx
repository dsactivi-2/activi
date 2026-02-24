import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import MetricsGrid from '../MetricsGrid'

// recharts uses browser APIs (ResizeObserver, SVG layout) that are unavailable in
// jsdom. Replace every chart primitive with a minimal stub so that the component
// tree can render without errors and the wrapper divs are still accessible.
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  AreaChart: () => <div data-testid="mock-area-chart" />,
  Area: () => null,
  LineChart: () => <div data-testid="mock-line-chart" />,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
}))

const defaultMetrics = {
  cpu: 45,
  memory: 60,
  disk: 30,
  network: 20,
  requestsPerMinute: 750,
}

describe('MetricsGrid', () => {
  describe('container', () => {
    it('renders the metrics grid container', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByTestId('metrics-grid')).toBeInTheDocument()
    })
  })

  describe('chart sections', () => {
    it('renders the CPU chart section', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByTestId('cpu-chart')).toBeInTheDocument()
    })

    it('renders the Requests chart section', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByTestId('requests-chart')).toBeInTheDocument()
    })

    it('renders the mocked AreaChart inside the CPU chart section', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      const cpuSection = screen.getByTestId('cpu-chart')
      expect(cpuSection.querySelector('[data-testid="mock-area-chart"]')).not.toBeNull()
    })

    it('renders the mocked LineChart inside the Requests chart section', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      const requestsSection = screen.getByTestId('requests-chart')
      expect(requestsSection.querySelector('[data-testid="mock-line-chart"]')).not.toBeNull()
    })
  })

  describe('headings', () => {
    it('shows the "System-Metriken" section heading', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByText('System-Metriken')).toBeInTheDocument()
    })

    it('shows the "CPU Auslastung (24h)" chart heading', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByText('CPU Auslastung (24h)')).toBeInTheDocument()
    })

    it('shows the "Requests pro Minute" chart heading', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByText('Requests pro Minute')).toBeInTheDocument()
    })

    it('renders all three headings at the same time', () => {
      render(<MetricsGrid metrics={defaultMetrics} />)

      expect(screen.getByText('System-Metriken')).toBeInTheDocument()
      expect(screen.getByText('CPU Auslastung (24h)')).toBeInTheDocument()
      expect(screen.getByText('Requests pro Minute')).toBeInTheDocument()
    })
  })
})
