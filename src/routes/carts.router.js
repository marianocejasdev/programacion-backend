import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const manager = new CartManager("./src/data/carts.json");

router.post("/", async (req, res) => {
    res.json(await manager.create());
});

router.get("/:cid", async (req, res) => {
    const cart = await manager.getById(req.params.cid);
    cart ? res.json(cart.products) : res.sendStatus(404);
});

router.post("/:cid/product/:pid", async (req, res) => {
    const c = await manager.addProduct(req.params.cid, req.params.pid);
    c ? res.json(c) : res.sendStatus(404);
});

export default router;
