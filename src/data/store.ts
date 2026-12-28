import {
  User,
  SafeUser,
  Category,
  Ticket,
  Comment,
  TicketHistory,
} from "../types/models.types";

const initialUsers: User[] = [
  {
    id: "user-1",
    name: "Admin User",
    email: "admin@servicedesk.com",
    password: "",
    role: "admin",
    createdAt: "2026-01-01T09:00:00.000Z",
  },
  {
    id: "user-2",
    name: "Support Agent",
    email: "agent@servicedesk.com",
    password: "",
    role: "agent",
    createdAt: "2026-01-01T09:05:00.000Z",
  },
  {
    id: "user-3",
    name: "John Customer",
    email: "customer@servicedesk.com",
    password: "",
    role: "customer",
    createdAt: "2026-01-01T09:10:00.000Z",
  },
];

const initialCategories: Category[] = [
  {
    id: "cat-1",
    name: "Network & Internet",
    description: "Wi-Fi, VPN, and connectivity issues",
    createdAt: "2026-01-01T09:15:00.000Z",
  },
  {
    id: "cat-2",
    name: "Hardware & Laptop",
    description: "Laptop, monitor, keyboard, and printer issues",
    createdAt: "2026-01-01T09:16:00.000Z",
  },
  {
    id: "cat-3",
    name: "Software & Access",
    description: "Application bugs, license requests, and account permissions",
    createdAt: "2026-01-01T09:17:00.000Z",
  },
];

const initialTickets: Ticket[] = [
  {
    id: "ticket-1",
    title: "VPN disconnects every 10 minutes",
    description: "Office VPN drops repeatedly when working from home.",
    status: "open",
    priority: "high",
    categoryId: "cat-1",
    createdBy: "user-3",
    assignedTo: "user-2",
    createdAt: "2026-01-02T10:00:00.000Z",
    updatedAt: "2026-01-02T10:00:00.000Z",
  },
];

const initialComments: Comment[] = [
  {
    id: "comment-1",
    ticketId: "ticket-1",
    userId: "user-2",
    message: "We are checking your VPN gateway logs now.",
    createdAt: "2026-01-02T10:15:00.000Z",
  },
];

const initialHistory: TicketHistory[] = [
  {
    id: "hist-1",
    ticketId: "ticket-1",
    changedBy: "user-3",
    field: "status",
    oldValue: null,
    newValue: "open",
    changedAt: "2026-01-02T10:00:00.000Z",
  },
];

export const users: User[] = initialUsers.map((item) => ({ ...item }));
export const categories: Category[] = initialCategories.map((item) => ({
  ...item,
}));
export const tickets: Ticket[] = initialTickets.map((item) => ({ ...item }));
export const comments: Comment[] = initialComments.map((item) => ({ ...item }));
export const ticketHistory: TicketHistory[] = initialHistory.map((item) => ({
  ...item,
}));
export const revokedTokens: string[] = [];

export const toSafeUser = (user: User): SafeUser => {
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

export const resetStore = (): void => {
  users.length = 0;
  users.push(...initialUsers.map((item) => ({ ...item })));

  categories.length = 0;
  categories.push(...initialCategories.map((item) => ({ ...item })));

  tickets.length = 0;
  tickets.push(...initialTickets.map((item) => ({ ...item })));

  comments.length = 0;
  comments.push(...initialComments.map((item) => ({ ...item })));

  ticketHistory.length = 0;
  ticketHistory.push(...initialHistory.map((item) => ({ ...item })));

  revokedTokens.length = 0;
};
