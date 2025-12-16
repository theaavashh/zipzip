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
    let config = await prisma.contactConfig.findUnique({ where: { id: 1 } });
    if (!config) {
      config = await prisma.contactConfig.create({ data: { id: 1, showDistributor: false } });
    }
    return res.json({ config });
  } catch {
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/", async (req, res) => {
  try {
    const { heroTitle, heroDescription, showDistributor, offices } = req.body || {};
    const updated = await prisma.contactConfig.upsert({
      where: { id: 1 },
      update: {
        ...(heroTitle !== undefined ? { heroTitle } : {}),
        ...(heroDescription !== undefined ? { heroDescription } : {}),
        ...(showDistributor !== undefined ? { showDistributor: !!showDistributor } : {}),
        ...(offices !== undefined ? { offices } : {}),
      },
      create: {
        id: 1,
        heroTitle,
        heroDescription,
        showDistributor: !!showDistributor,
        offices,
      },
    });
    return res.json({ config: updated });
  } catch {
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;

