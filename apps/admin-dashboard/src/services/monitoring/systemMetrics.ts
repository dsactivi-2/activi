import os from 'os'
import si from 'systeminformation'

export interface DetailedSystemMetrics {
  cpu: {
    usage: number
    cores: number
    loadAverage: number[]
  }
  memory: {
    usage: number
    total: number
    free: number
    used: number
  }
  disk: {
    usage: number
    total: number
    free: number
    used: number
  }
  network: {
    bytesReceived: number
    bytesSent: number
  }
  uptime: number
}

export async function getSystemMetrics(): Promise<DetailedSystemMetrics> {
  const [cpu, mem, disk, network] = await Promise.all([
    getCpuMetrics(),
    getMemoryMetrics(),
    getDiskMetrics(),
    getNetworkMetrics(),
  ])

  return {
    cpu,
    memory: mem,
    disk,
    network,
    uptime: os.uptime(),
  }
}

async function getCpuMetrics() {
  try {
    const cpuUsage = await si.currentLoad()
    const loadAvg = os.loadavg()
    return {
      usage: cpuUsage.currentLoad,
      cores: os.cpus().length,
      loadAverage: loadAvg,
    }
  } catch (error) {
    console.error('Error getting CPU metrics:', error)
    return {
      usage: 0,
      cores: os.cpus().length,
      loadAverage: os.loadavg(),
    }
  }
}

async function getMemoryMetrics() {
  try {
    const mem = await si.mem()
    const usage = (mem.used / mem.total) * 100
    return {
      usage: isNaN(usage) ? 0 : usage,
      total: mem.total,
      free: mem.free,
      used: mem.used,
    }
  } catch (error) {
    console.error('Error getting memory metrics:', error)
    const total = os.totalmem()
    const free = os.freemem()
    return {
      usage: ((total - free) / total) * 100,
      total,
      free,
      used: total - free,
    }
  }
}

async function getDiskMetrics() {
  try {
    const fsSize = await si.fsSize()
    if (fsSize.length === 0) {
      throw new Error('No disk information available')
    }
    const root = fsSize[0]
    const usage = (root.used / root.size) * 100
    return {
      usage: isNaN(usage) ? 0 : usage,
      total: root.size,
      free: root.available,
      used: root.used,
    }
  } catch (error) {
    console.error('Error getting disk metrics:', error)
    return {
      usage: 0,
      total: 0,
      free: 0,
      used: 0,
    }
  }
}

async function getNetworkMetrics() {
  try {
    const stats = await si.networkStats()
    if (stats.length === 0) {
      return {
        bytesReceived: 0,
        bytesSent: 0,
      }
    }
    const total = stats.reduce(
      (acc, stat) => ({
        bytesReceived: acc.bytesReceived + stat.rx_bytes,
        bytesSent: acc.bytesSent + stat.tx_bytes,
      }),
      { bytesReceived: 0, bytesSent: 0 }
    )
    return total
  } catch (error) {
    console.error('Error getting network metrics:', error)
    return {
      bytesReceived: 0,
      bytesSent: 0,
    }
  }
}
