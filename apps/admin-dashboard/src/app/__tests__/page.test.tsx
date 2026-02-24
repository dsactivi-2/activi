import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import AdminDashboard from '../page'

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const mockMetrics = {
  cpu: 45.2,
  memory: 60.1,
  disk: 70.3,
  network: 30.0,
  activeUsers: 250,
  requestsPerMinute: 1500,
  errorRate: 1.5,
  uptime: 86400,
}

// ---------------------------------------------------------------------------
// Module mocks
// ---------------------------------------------------------------------------

vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: { email: 'test@test.com', role: 'admin' },
    loading: false,
    logout: vi.fn(),
  }),
}))

vi.mock('@/components/auth/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

vi.mock('@/components/Header', () => ({
  Header: () => <div data-testid="dashboard-header" />,
}))

vi.mock('@/components/SkillLibrary', () => ({
  default: () => null,
}))

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  LineChart: ({ children }: { children: React.ReactNode }) => <svg>{children}</svg>,
  BarChart: ({ children }: { children: React.ReactNode }) => <svg>{children}</svg>,
  AreaChart: ({ children }: { children: React.ReactNode }) => <svg>{children}</svg>,
  PieChart: ({ children }: { children: React.ReactNode }) => <svg>{children}</svg>,
  Line: () => null,
  Bar: () => null,
  Area: () => null,
  Pie: () => null,
  Cell: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
}))

// Mock sub-components so tests are not coupled to their internals
vi.mock('@/components/StatusOverview', () => ({
  default: () => <div data-testid="status-overview" />,
}))

vi.mock('@/components/MetricsGrid', () => ({
  default: () => <div data-testid="metrics-grid" />,
}))

vi.mock('@/components/SystemStatus', () => ({
  default: () => <div data-testid="system-status" />,
}))

vi.mock('@/components/ActivityLog', () => ({
  default: () => <div data-testid="activity-log" />,
}))

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildFetchMock(data: unknown = mockMetrics): typeof global.fetch {
  return vi.fn().mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue(data),
  } as unknown as Response)
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('AdminDashboard page', () => {
  beforeEach(() => {
    global.fetch = buildFetchMock()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('shows loading state initially', () => {
    global.fetch = vi.fn().mockReturnValue(new Promise(() => {}))

    render(<AdminDashboard />)

    expect(screen.getByTestId('loading-state')).toBeDefined()
    expect(screen.getByText('Lade Dashboard...')).toBeDefined()
  })

  it('renders the dashboard after data loads', async () => {
    render(<AdminDashboard />)

    expect(await screen.findByTestId('admin-dashboard')).toBeDefined()
    expect(await screen.findByTestId('dashboard-main')).toBeDefined()
  })

  it('renders the header after data loads', async () => {
    render(<AdminDashboard />)

    expect(await screen.findByTestId('dashboard-header')).toBeDefined()
  })

  it('renders all sub-components after data loads', async () => {
    render(<AdminDashboard />)

    await screen.findByTestId('admin-dashboard')

    expect(screen.getByTestId('status-overview')).toBeDefined()
    expect(screen.getByTestId('metrics-grid')).toBeDefined()
    expect(screen.getByTestId('system-status')).toBeDefined()
    expect(screen.getByTestId('activity-log')).toBeDefined()
  })

  it('fetches from /api/status on mount', async () => {
    render(<AdminDashboard />)

    await screen.findByTestId('admin-dashboard')

    expect(global.fetch).toHaveBeenCalledWith('/api/status')
  })

  it('does not show loading state after data loads', async () => {
    render(<AdminDashboard />)

    await screen.findByTestId('admin-dashboard')

    expect(screen.queryByTestId('loading-state')).toBeNull()
  })

  it('refetches data after 30 seconds', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    global.fetch = buildFetchMock()

    render(<AdminDashboard />)

    await screen.findByTestId('admin-dashboard')

    const callCountAfterMount = (global.fetch as ReturnType<typeof vi.fn>).mock.calls.length

    vi.advanceTimersByTime(30000)

    await waitFor(() => {
      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(callCountAfterMount)
    })
  })
})
