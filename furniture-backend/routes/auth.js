const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { db } = require("../database");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 5,
  message: { error: "محاولات كثيرة، حاول بعد 15 دقيقة" },
});

router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "البريد وكلمة المرور مطلوبان" });
    const admin = await db("admins").where({ email: email.toLowerCase().trim() }).first();
    if (!admin) return res.status(401).json({ error: "البريد أو كلمة المرور غير صحيحة" });
    const isValid = bcrypt.compareSync(password, admin.password);
    if (!isValid) return res.status(401).json({ error: "البريد أو كلمة المرور غير صحيحة" });
    const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
    res.json({ success: true, token, admin: { id: admin.id, email: admin.email } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/change-password", authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return res.status(400).json({ error: "جميع الحقول مطلوبة" });
    if (newPassword.length < 8) return res.status(400).json({ error: "كلمة المرور يجب أن تكون 8 أحرف على الأقل" });
    const admin = await db("admins").where({ id: req.admin.id }).first();
    if (!bcrypt.compareSync(currentPassword, admin.password)) return res.status(401).json({ error: "كلمة المرور الحالية غير صحيحة" });
    await db("admins").where({ id: req.admin.id }).update({ password: bcrypt.hashSync(newPassword, 12) });
    res.json({ success: true, message: "تم تغيير كلمة المرور" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/verify", authMiddleware, (req, res) => res.json({ valid: true, admin: req.admin }));

module.exports = router;
