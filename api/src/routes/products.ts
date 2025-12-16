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
    const products = await prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } });
    return res.json({ products });
  } catch {
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, description, ingredients, howToEat, image, categoryId, subcategory } = req.body || {};
    if (!name || !categoryId) return res.status(400).json({ error: "Name and categoryId are required" });
  const created = await prisma.product.create({
      data: { name, description, ingredients, howToEat, image, categoryId: Number(categoryId), subcategory },
      include: { category: true },
    });
    return res.status(201).json({ product: created });
  } catch {
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid id" });
    const { name, description, ingredients, howToEat, image, categoryId, subcategory } = req.body || {};
  const updated = await prisma.product.update({
      where: { id },
      data: {
        ...(name ? { name } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(ingredients !== undefined ? { ingredients } : {}),
        ...(howToEat !== undefined ? { howToEat } : {}),
        ...(image !== undefined ? { image } : {}),
        ...(categoryId ? { categoryId: Number(categoryId) } : {}),
        ...(subcategory !== undefined ? { subcategory } : {}),
      },
      include: { category: true },
    });
    return res.json({ product: updated });
  } catch (err: any) {
    if (err?.code === "P2025") return res.status(404).json({ error: "Product not found" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid id" });
    await prisma.product.delete({ where: { id } });
    return res.status(204).send();
  } catch (err: any) {
    if (err?.code === "P2025") return res.status(404).json({ error: "Product not found" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
