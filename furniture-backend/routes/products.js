const express = require("express");
const path = require("path");
const fs = require("fs");
const { db } = require("../database");
const authMiddleware = require("../middleware/auth");
const upload = require("../middleware/upload");
const router = express.Router();

async function buildProduct(id) {
  const row = await db("products as p").leftJoin("categories as c","p.category_id","c.id")
    .select("p.*","c.name as category_name","c.icon as category_icon").where("p.id",id).first();
  if (!row) return null;
  const images = await db("product_images").where({ product_id: id }).orderBy("sort_order");
  return { ...row, featured: row.featured===1, in_stock: row.in_stock===1,
    images: images.map(i => ({ id:i.id, url:i.url, filename:i.filename, is_primary:i.is_primary===1 })) };
}

router.get("/", async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    let q = db("products as p").leftJoin("categories as c","p.category_id","c.id")
      .select("p.*","c.name as category_name","c.icon as category_icon");
    if (category) q = q.where("p.category_id", parseInt(category));
    if (featured === "true") q = q.where("p.featured", 1);
    if (search) q = q.where(function() { this.where("p.name","like",`%${search}%`).orWhere("p.description","like",`%${search}%`); });
    const rows = await q.orderBy("p.created_at","desc");
    const products = await Promise.all(rows.map(r => buildProduct(r.id)));
    res.json(products.filter(Boolean));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/:id", async (req, res) => {
  try {
    const p = await buildProduct(req.params.id);
    if (!p) return res.status(404).json({ error: "المنتج غير موجود" });
    res.json(p);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", authMiddleware, upload.array("images", 10), async (req, res) => {
  try {
    const { name, description, price, category_id, featured, in_stock } = req.body;
    if (!name || !price) return res.status(400).json({ error: "الاسم والسعر مطلوبان" });
    const [id] = await db("products").insert({
      name: name.trim(), description: description||"", price: parseFloat(price),
      category_id: category_id ? parseInt(category_id) : null,
      featured: featured==="true"||featured===true ? 1:0,
      in_stock: in_stock==="false"||in_stock===false ? 0:1,
    });
    if (req.files?.length) {
      await db("product_images").insert(req.files.map((f,i) => ({
        product_id:id, filename:f.filename, url:`/uploads/${f.filename}`, is_primary:i===0?1:0, sort_order:i
      })));
    }
    if (req.body.image_urls) {
      const urls = req.body.image_urls.split("\n").map(u=>u.trim()).filter(Boolean);
      const offset = req.files?.length||0;
      await db("product_images").insert(urls.map((url,i) => ({
        product_id:id, filename:url, url, is_primary:i===0&&offset===0?1:0, sort_order:offset+i
      })));
    }
    res.status(201).json(await buildProduct(id));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put("/:id", authMiddleware, upload.array("images", 10), async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await db("products").where({ id }).first();
    if (!existing) return res.status(404).json({ error: "المنتج غير موجود" });
    const { name, description, price, category_id, featured, in_stock, delete_images } = req.body;
    await db("products").where({ id }).update({
      name: name||existing.name, description: description!==undefined?description:existing.description,
      price: price?parseFloat(price):existing.price,
      category_id: category_id!==undefined?(category_id?parseInt(category_id):null):existing.category_id,
      featured: featured!==undefined?(featured==="true"||featured===true?1:0):existing.featured,
      in_stock: in_stock!==undefined?(in_stock==="false"||in_stock===false?0:1):existing.in_stock,
      updated_at: db.fn.now(),
    });
    if (delete_images) {
      const toDelete = JSON.parse(delete_images);
      for (const imgId of toDelete) {
        const img = await db("product_images").where({ id:imgId, product_id:id }).first();
        if (img) {
          const fp = path.join(__dirname,"../uploads",img.filename);
          if (fs.existsSync(fp)) fs.unlinkSync(fp);
          await db("product_images").where({ id:imgId }).delete();
        }
      }
    }
    const currentCount = await db("product_images").where({ product_id:id }).count("id as cnt").first();
    const offset = parseInt(currentCount.cnt)||0;
    if (req.files?.length) {
      await db("product_images").insert(req.files.map((f,i) => ({
        product_id:id, filename:f.filename, url:`/uploads/${f.filename}`, is_primary:0, sort_order:offset+i
      })));
    }
    res.json(await buildProduct(id));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    if (!await db("products").where({ id }).first()) return res.status(404).json({ error: "المنتج غير موجود" });
    const images = await db("product_images").where({ product_id:id });
    images.forEach(img => { const fp = path.join(__dirname,"../uploads",img.filename); if(fs.existsSync(fp)) fs.unlinkSync(fp); });
    await db("products").where({ id }).delete();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
