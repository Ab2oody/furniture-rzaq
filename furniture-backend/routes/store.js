const express = require("express");
const { db } = require("../database");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const rows = await db("store_info").select("key", "value");
    const info = {};
    rows.forEach(r => info[r.key] = r.value);
    res.json(info);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put("/", authMiddleware, async (req, res) => {
  try {
    const allowed = ["name","tagline","description","phone","phone2","email","address","workHours","established","facebook","instagram","whatsapp"];
    for (const [key, value] of Object.entries(req.body)) {
      if (!allowed.includes(key)) continue;
      const exists = await db("store_info").where({ key }).first();
      if (exists) await db("store_info").where({ key }).update({ value });
      else await db("store_info").insert({ key, value });
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
