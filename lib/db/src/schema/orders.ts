import { pgTable, serial, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./auth";

export const ordersTable = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => usersTable.id),
  productId: varchar("product_id").notNull(),
  productName: varchar("product_name").notNull(),
  productStorage: varchar("product_storage").notNull(),
  productPrice: varchar("product_price").notNull(),
  fullName: varchar("full_name").notNull(),
  dni: varchar("dni", { length: 8 }).notNull(),
  phone: varchar("phone").notNull(),
  ebayTracking: varchar("ebay_tracking").notNull(),
  comments: text("comments"),
  status: varchar("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({
  id: true,
  userId: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof ordersTable.$inferSelect;
