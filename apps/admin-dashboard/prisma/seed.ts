import { PrismaClient, UserRole, LogLevel, AlertCondition, AlertStatus } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Users
  const adminHash = await bcrypt.hash("admin123", 10);
  const viewerHash = await bcrypt.hash("viewer123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@activi.local" },
    update: {},
    create: {
      email: "admin@activi.local",
      passwordHash: adminHash,
      role: UserRole.ADMIN,
    },
  });

  const viewer = await prisma.user.upsert({
    where: { email: "viewer@activi.local" },
    update: {},
    create: {
      email: "viewer@activi.local",
      passwordHash: viewerHash,
      role: UserRole.VIEWER,
    },
  });

  console.log("  ✓ Users:", admin.email, viewer.email);

  // Metrics (letzte 24h simulieren)
  const now = new Date();
  const metricTypes = ["cpu", "memory", "disk"];
  const metricsToCreate: Array<{
    metricType: string;
    value: number;
    timestamp: Date;
    metadata?: object;
  }> = [];

  for (let h = 0; h < 24; h++) {
    for (const type of metricTypes) {
      const baseValue = type === "cpu" ? 45 : type === "memory" ? 62 : 78;
      const variance = Math.random() * 30 - 10;
      const ts = new Date(now);
      ts.setHours(ts.getHours() - (23 - h));
      metricsToCreate.push({
        metricType: type,
        value: Math.max(0, Math.min(100, baseValue + variance)),
        timestamp: ts,
        metadata: { host: "localhost", unit: "%" },
      });
    }
  }

  await prisma.metric.createMany({ data: metricsToCreate });
  console.log("  ✓ Metrics:", metricsToCreate.length, "Einträge");

  // Logs
  const logEntries = [
    { level: LogLevel.INFO, message: "System gestartet", source: "system" },
    { level: LogLevel.SUCCESS, message: "Datenbank-Verbindung hergestellt", source: "db" },
    { level: LogLevel.INFO, message: "Metrics Collector aktiv", source: "monitoring" },
    { level: LogLevel.WARNING, message: "CPU-Auslastung über 80%", source: "metrics" },
    { level: LogLevel.ERROR, message: "Externe API Timeout", source: "api" },
    { level: LogLevel.INFO, message: "Backup abgeschlossen", source: "cron" },
    { level: LogLevel.SUCCESS, message: "Alert Rule erstellt", source: "alerts" },
  ];

  for (const entry of logEntries) {
    const ts = new Date(now);
    ts.setMinutes(ts.getMinutes() - Math.floor(Math.random() * 60));
    await prisma.log.create({
      data: {
        ...entry,
        timestamp: ts,
        metadata: { requestId: `req-${Math.random().toString(36).slice(2)}` },
      },
    });
  }
  console.log("  ✓ Logs:", logEntries.length, "Einträge");

  // Alert Rules
  const cpuRule = await prisma.alertRule.upsert({
    where: { id: "00000000-0000-0000-0000-000000000001" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "CPU High",
      metricType: "cpu",
      threshold: 90,
      condition: AlertCondition.GT,
      enabled: true,
      notificationChannels: { email: true, slack: false },
    },
  });

  const memRule = await prisma.alertRule.upsert({
    where: { id: "00000000-0000-0000-0000-000000000002" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Memory Low",
      metricType: "memory",
      threshold: 10,
      condition: AlertCondition.LT,
      enabled: true,
      notificationChannels: { email: true },
    },
  });

  console.log("  ✓ Alert Rules:", cpuRule.name, memRule.name);

  // Alert History
  await prisma.alert.createMany({
    data: [
      {
        ruleId: cpuRule.id,
        metricValue: 92.5,
        status: AlertStatus.RESOLVED,
        resolvedAt: new Date(now.getTime() - 3600000),
      },
      {
        ruleId: cpuRule.id,
        metricValue: 88.2,
        status: AlertStatus.ACTIVE,
      },
    ],
  });
  console.log("  ✓ Alerts: 2 Einträge");

  console.log("✅ Seed abgeschlossen");
}

main()
  .catch((e) => {
    console.error("❌ Seed fehlgeschlagen:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
