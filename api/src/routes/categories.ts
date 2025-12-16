import { Router } from "express";
import prisma from "../lib/prisma";
import jwt from "jsonwebtoken";

const router = Router();

router.use((req, res, next) => {
  try {
    const auth = req.headers["authorization"] || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    const secret = process.env.JWT_SECRET || "zipzip-dev-secret";
    jwt.verify(token, secret);
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
});

router.get("/", async (req, res) => {
  try {
    const categories = await prisma.category.findMany({ orderBy: { createdAt: "asc" } });
    return res.json({ categories });
  } catch {
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, subcategories } = req.body || {};
    if (!name) return res.status(400).json({ error: "Name is required" });
    const created = await prisma.category.create({
      data: { name, subcategories: Array.isArray(subcategories) ? subcategories : [] },
    });
    return res.status(201).json({ category: created });
  } catch (err: any) {
    if (err?.code === "P2002") return res.status(409).json({ error: "Category name already exists" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid id" });
    const { name, subcategories } = req.body || {};
    const updated = await prisma.category.update({
      where: { id },
      data: {
        ...(name ? { name } : {}),
        ...(Array.isArray(subcategories) ? { subcategories } : {}),
      },
    });
    return res.json({ category: updated });
  } catch (err: any) {
    if (err?.code === "P2025") return res.status(404).json({ error: "Category not found" });
    if (err?.code === "P2002") return res.status(409).json({ error: "Category name already exists" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid id" });
    await prisma.category.delete({ where: { id } });
    return res.status(204).send();
  } catch (err: any) {
    if (err?.code === "P2025") return res.status(404).json({ error: "Category not found" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;

