import { Router, type IRouter } from "express";
import { AdminLoginBody } from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "20108922";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "admin-csb-20108922";

router.post("/admin/login", (req: any, res) => {
  try {
    const body = AdminLoginBody.parse(req.body);
    if (body.password !== ADMIN_PASSWORD) {
      res.status(401).json({ error: "Invalid password" });
      return;
    }
    res.json({
      token: ADMIN_TOKEN,
      message: "Login successful",
    });
  } catch (err) {
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
