import fs from "fs/promises";

export default class ProductManager {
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

    async add(product) {
        const list = await this.getAll();
        const id = list.length ? Math.max(...list.map(p => p.id)) + 1 : 1;
        const newProd = { id, ...product };
        list.push(newProd);
        await this.save(list);
        return newProd;
    }

    async getById(id) {
        const list = await this.getAll();
        return list.find(p => p.id == id);
    }

    async update(id, data) {
        const list = await this.getAll();
        const i = list.findIndex(p => p.id == id);
        if (i === -1) return null;

        list[i] = { ...list[i], ...data, id: list[i].id };
        await this.save(list);
        return list[i];
    }

    async delete(id) {
        const list = await this.getAll();
        await this.save(list.filter(p => p.id != id));
    }
}
