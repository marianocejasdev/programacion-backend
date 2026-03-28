import { Router } from "express";
import Product from "../models/Product.model.js";

const router = Router();

router.get("/products", async (req, res) => {

    let { page = 1 } = req.query;

    const result = await Product.paginate({}, { page, limit: 10 });

    res.render("products", {
        products: result.docs,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
        nextPage: result.nextPage,
        prevPage: result.prevPage
    });
});

router.get("/carts/:cid", async (req, res) => {

    const cart = await Cart.findById(req.params.cid)
        .populate("products.product");

    res.render("cart", { cart });
});

export default router;