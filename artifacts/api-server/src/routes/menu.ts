import { Router, type IRouter } from "express";
import { db, menuItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateMenuItemBody,
  UpdateMenuItemBody,
} from "@workspace/api-zod";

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

router.get("/menu", async (_req, res) => {
  try {
    const items = await db.select().from(menuItemsTable).orderBy(menuItemsTable.id);
    const mapped = items.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      description: item.description ?? undefined,
      category: item.category,
      imageUrl: item.imageUrl ?? undefined,
      isPopular: item.isPopular,
      isAvailable: item.isAvailable,
      createdAt: item.createdAt?.toISOString(),
    }));
    res.json(mapped);
  } catch (err) {
    req.log?.error({ err }, "Failed to fetch menu");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/menu", requireAdmin, async (req: any, res) => {
  try {
    const body = CreateMenuItemBody.parse(req.body);
    const [item] = await db
      .insert(menuItemsTable)
      .values({
        name: body.name,
        price: String(body.price),
        description: body.description,
        category: body.category as any,
        imageUrl: body.imageUrl,
        isPopular: body.isPopular ?? false,
        isAvailable: body.isAvailable ?? true,
      })
      .returning();
    res.status(201).json({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      description: item.description ?? undefined,
      category: item.category,
      imageUrl: item.imageUrl ?? undefined,
      isPopular: item.isPopular,
      isAvailable: item.isAvailable,
      createdAt: item.createdAt?.toISOString(),
    });
  } catch (err) {
    req.log?.error({ err }, "Failed to create menu item");
    res.status(400).json({ error: "Invalid data" });
  }
});

router.put("/menu/:id", requireAdmin, async (req: any, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }
    const body = UpdateMenuItemBody.parse(req.body);
    const [item] = await db
      .update(menuItemsTable)
      .set({
        name: body.name,
        price: String(body.price),
        description: body.description,
        category: body.category as any,
        imageUrl: body.imageUrl,
        isPopular: body.isPopular ?? false,
        isAvailable: body.isAvailable ?? true,
      })
      .where(eq(menuItemsTable.id, id))
      .returning();
    if (!item) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      description: item.description ?? undefined,
      category: item.category,
      imageUrl: item.imageUrl ?? undefined,
      isPopular: item.isPopular,
      isAvailable: item.isAvailable,
      createdAt: item.createdAt?.toISOString(),
    });
  } catch (err) {
    req.log?.error({ err }, "Failed to update menu item");
    res.status(400).json({ error: "Invalid data" });
  }
});

router.delete("/menu/:id", requireAdmin, async (req: any, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }
    const [deleted] = await db
      .delete(menuItemsTable)
      .where(eq(menuItemsTable.id, id))
      .returning();
    if (!deleted) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    req.log?.error({ err }, "Failed to delete menu item");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
