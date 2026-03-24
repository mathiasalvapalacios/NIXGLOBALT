import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { db, ordersTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

// ── Helpers ────────────────────────────────────────────────────────────────

function isAdmin(req: Request): boolean {
  if (!req.isAuthenticated()) return false;
  const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map(e => e.trim().toLowerCase()).filter(Boolean);
  const userEmail = (req.user.email ?? "").toLowerCase();
  return adminEmails.length > 0 && adminEmails.includes(userEmail);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!isAdmin(req)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  next();
}

const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;

// ── Customer routes ─────────────────────────────────────────────────────────

router.get("/orders", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const orders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, req.user.id))
    .orderBy(desc(ordersTable.createdAt));

  res.json({ orders });
});

router.post("/orders", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { productId, productName, productStorage, productPrice, fullName, dni, phone, ebayTracking, comments } = req.body as Record<string, string>;

  if (!productId || !productName || !productStorage || !productPrice || !fullName || !dni || !phone || !ebayTracking) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const [order] = await db
    .insert(ordersTable)
    .values({
      userId: req.user.id,
      productId,
      productName,
      productStorage,
      productPrice,
      fullName,
      dni,
      phone,
      ebayTracking,
      comments: comments ?? null,
    })
    .returning();

  req.log.info({ orderId: order.id, userId: req.user.id }, "Order created");
  res.status(201).json({ order });
});

// ── Admin routes ─────────────────────────────────────────────────────────────

router.get("/admin/orders", requireAdmin, async (req, res): Promise<void> => {
  const orders = await db
    .select({
      id: ordersTable.id,
      productId: ordersTable.productId,
      productName: ordersTable.productName,
      productStorage: ordersTable.productStorage,
      productPrice: ordersTable.productPrice,
      fullName: ordersTable.fullName,
      dni: ordersTable.dni,
      phone: ordersTable.phone,
      ebayTracking: ordersTable.ebayTracking,
      comments: ordersTable.comments,
      status: ordersTable.status,
      createdAt: ordersTable.createdAt,
      updatedAt: ordersTable.updatedAt,
      userId: ordersTable.userId,
      userEmail: usersTable.email,
      userFirstName: usersTable.firstName,
      userLastName: usersTable.lastName,
    })
    .from(ordersTable)
    .leftJoin(usersTable, eq(ordersTable.userId, usersTable.id))
    .orderBy(desc(ordersTable.createdAt));

  res.json({ orders });
});

router.patch("/admin/orders/:id", requireAdmin, async (req, res): Promise<void> => {
  const orderId = Number(req.params.id);
  if (isNaN(orderId)) {
    res.status(400).json({ error: "Invalid order ID" });
    return;
  }

  const { status, ebayTracking } = req.body as { status?: string; ebayTracking?: string };

  if (status && !ORDER_STATUSES.includes(status as typeof ORDER_STATUSES[number])) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  const updateData: Partial<typeof ordersTable.$inferInsert> = {};
  if (status) updateData.status = status;
  if (ebayTracking) updateData.ebayTracking = ebayTracking;

  if (Object.keys(updateData).length === 0) {
    res.status(400).json({ error: "Nothing to update" });
    return;
  }

  const [updated] = await db
    .update(ordersTable)
    .set(updateData)
    .where(eq(ordersTable.id, orderId))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  req.log.info({ orderId, status, updatedBy: req.user.email }, "Order updated");
  res.json({ order: updated });
});

router.get("/admin/me", (req, res): void => {
  res.json({ isAdmin: isAdmin(req) });
});

export default router;
