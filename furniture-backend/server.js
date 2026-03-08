require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const { initDB } = require("./database");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/store", require("./routes/store"));

app.get("/api/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));
app.use((req, res) => res.status(404).json({ error: "الصفحة غير موجودة" }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (err.code === "LIMIT_FILE_SIZE") return res.status(400).json({ error: "حجم الصورة كبير جداً" });
  res.status(500).json({ error: err.message || "خطأ في السيرفر" });
});

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error("DB init failed:", err);
  process.exit(1);
});
