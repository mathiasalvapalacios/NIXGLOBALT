import { Router, type IRouter } from "express";
import { db, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/orders", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const orders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, req.user.id))
    .orderBy(ordersTable.createdAt);

  res.json({ orders });
});

router.post("/orders", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { productId, productName, productStorage, productPrice, fullName, dni, phone, ebayTracking, comments } = req.body;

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

export default router;
