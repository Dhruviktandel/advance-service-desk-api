export type UserRole = "customer" | "agent" | "admin";

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export type SafeUser = Omit<User, "password">;

export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  categoryId: string;
  createdBy: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  ticketId: string;
  userId: string;
  message: string;
  createdAt: string;
}

export interface TicketHistory {
  id: string;
  ticketId: string;
  changedBy: string;
  field: string;
  oldValue: string | null;
  newValue: string | null;
  changedAt: string;
}