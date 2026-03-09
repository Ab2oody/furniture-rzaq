require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const fs = require("fs");
const { initDB } = require("./database");

const app = express();
const PORT = process.env.PORT || 8080;

// المسار إلى build الخاص بالواجهة
const frontendDistPath = path.join(__dirname, "../furniture-store/dist");

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/store", require("./routes/store"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// تقديم ملفات React بعد build
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));

  // أي route ليس API يرجع index.html
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
}

// 404 خاص فقط بمسارات API غير الموجودة
app.use("/api/*", (req, res) => {
  res.status(404).json({ error: "الصفحة غير موجودة" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "حجم الصورة كبير جداً" });
  }
  res.status(500).json({ error: err.message || "خطأ في السيرفر" });
});

initDB()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB init failed:", err);
    process.exit(1);
  });