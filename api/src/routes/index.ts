import { Router } from "express";
import health from "./health";
import auth from "./auth";
import categories from "./categories";
import products from "./products";
import contact from "./contact";

const router = Router();

router.use("/health", health);
router.use("/auth", auth);
router.use("/categories", categories);
router.use("/products", products);
router.use("/contact", contact);

export default router;
