import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const manager = new ProductManager("./src/data/products.json");

router.get("/", async (req, res) => {
    res.json(await manager.getAll());
});

router.get("/:pid", async (req, res) => {
    const p = await manager.getById(req.params.pid);
    p ? res.json(p) : res.sendStatus(404);
});

router.post("/", async (req, res) => {
    res.json(await manager.add(req.body));
});

router.put("/:pid", async (req, res) => {
    const r = await manager.update(req.params.pid, req.body);
    r ? res.json(r) : res.sendStatus(404);
});

router.delete("/:pid", async (req, res) => {
    await manager.delete(req.params.pid);
    res.send("ok");
});

export default router;
