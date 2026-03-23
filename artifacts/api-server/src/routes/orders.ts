import { Router, type IRouter } from "express";
import { db, ordersTable } from "@workspace/db";
import { CreateOrderBody } from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "admin-csb-20108922";

function requireAdmin(req: any, res: any, next: any) {
  const token = req.headers["x-admin-token"];
  if (!token || token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

router.post("/orders", async (req: any, res) => {
  try {
    const body = CreateOrderBody.parse(req.body);
    const [order] = await db
      .insert(ordersTable)
      .values({
        customerName: body.customerName,
        customerPhone: body.customerPhone,
        notes: body.notes,
        items: body.items as any,
        totalAmount: String(body.totalAmount),
        status: "pending",
      })
      .returning();
    res.status(201).json({
      id: order.id,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      notes: order.notes ?? undefined,
      items: order.items as any,
      totalAmount: Number(order.totalAmount),
      status: order.status,
      createdAt: order.createdAt?.toISOString(),
    });
  } catch (err) {
    req.log?.error({ err }, "Failed to create order");
    res.status(400).json({ error: "Invalid order data" });
  }
});

router.get("/orders", requireAdmin, async (req: any, res) => {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .orderBy(ordersTable.createdAt);
    const mapped = orders.map((o) => ({
      id: o.id,
      customerName: o.customerName,
      customerPhone: o.customerPhone,
      notes: o.notes ?? undefined,
      items: o.items as any,
      totalAmount: Number(o.totalAmount),
      status: o.status,
      createdAt: o.createdAt?.toISOString(),
    }));
    res.json(mapped);
  } catch (err) {
    req.log?.error({ err }, "Failed to fetch orders");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
