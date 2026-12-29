import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@servicedesk.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@servicedesk.com",
      passwordHash,
      role: "admin",
    },
  });

  const agent = await prisma.user.upsert({
    where: { email: "agent@servicedesk.com" },
    update: {},
    create: {
      name: "Support Agent",
      email: "agent@servicedesk.com",
      passwordHash,
      role: "agent",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@servicedesk.com" },
    update: {},
    create: {
      name: "John Customer",
      email: "customer@servicedesk.com",
      passwordHash,
      role: "customer",
    },
  });

  const networkCategory = await prisma.category.upsert({
    where: { name: "Network & Internet" },
    update: {},
    create: {
      name: "Network & Internet",
    },
  });

  await prisma.category.upsert({
    where: { name: "Hardware & Laptop" },
    update: {},
    create: {
      name: "Hardware & Laptop",
    },
  });

  await prisma.category.upsert({
    where: { name: "Software & Access" },
    update: {},
    create: {
      name: "Software & Access",
    },
  });

  const existingTicketsCount = await prisma.ticket.count();
  if (existingTicketsCount === 0) {
    const ticket = await prisma.ticket.create({
      data: {
        subject: "VPN disconnects every 10 minutes",
        description: "Office VPN drops repeatedly when working from home.",
        status: "open",
        priority: "high",
        categoryId: networkCategory.id,
        customerId: customer.id,
        assignedAgentId: agent.id,
      },
    });

    await prisma.comment.create({
      data: {
        ticketId: ticket.id,
        userId: agent.id,
        message: "We are checking your VPN gateway logs now.",
      },
    });

    await prisma.ticketHistory.create({
      data: {
        ticketId: ticket.id,
        changedById: admin.id,
        previousStatus: null,
        newStatus: "open",
      },
    });
  }

  console.log("Seed data inserted successfully!");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
