const express = require("express");
const { db } = require("../database");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const cats = await db("categories as c")
      .leftJoin("products as p", "p.category_id", "c.id")
      .select("c.*", db.raw("COUNT(p.id) as product_count"))
      .groupBy("c.id").orderBy("c.id");
    res.json(cats);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, icon } = req.body;
    if (!name) return res.status(400).json({ error: "اسم التصنيف مطلوب" });
    const [id] = await db("categories").insert({ name: name.trim(), icon: icon || "🛋️" });
    const cat = await db("categories").where({ id }).first();
    res.status(201).json({ ...cat, product_count: 0 });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const cat = await db("categories").where({ id }).first();
    if (!cat) return res.status(404).json({ error: "التصنيف غير موجود" });
    const { name, icon } = req.body;
    await db("categories").where({ id }).update({ name: name || cat.name, icon: icon || cat.icon });
    const updated = await db("categories as c").leftJoin("products as p", "p.category_id", "c.id")
      .select("c.*", db.raw("COUNT(p.id) as product_count")).groupBy("c.id").where("c.id", id).first();
    res.json(updated);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    if (!await db("categories").where({ id }).first()) return res.status(404).json({ error: "التصنيف غير موجود" });
    await db("products").where({ category_id: id }).update({ category_id: null });
    await db("categories").where({ id }).delete();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
