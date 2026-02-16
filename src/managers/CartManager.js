import fs from "fs/promises";

export default class CartManager {
    constructor(path) {
        this.path = path;
    }

    async getAll() {
        try {
            return JSON.parse(await fs.readFile(this.path, "utf-8"));
        } catch {
            return [];
        }
    }

    async save(data) {
        await fs.writeFile(this.path, JSON.stringify(data, null, 2));
    }

    async create() {
        const carts = await this.getAll();
        const id = carts.length ? Math.max(...carts.map(c => c.id)) + 1 : 1;
        const cart = { id, products: [] };
        carts.push(cart);
        await this.save(carts);
        return cart;
    }

    async getById(id) {
        const carts = await this.getAll();
        return carts.find(c => c.id == id);
    }

    async addProduct(cid, pid) {
        const carts = await this.getAll();
        const cart = carts.find(c => c.id == cid);
        if (!cart) return null;

        const found = cart.products.find(p => p.product == pid);

        if (found) found.quantity++;
        else cart.products.push({ product: pid, quantity: 1 });

        await this.save(carts);
        return cart;
    }
}
