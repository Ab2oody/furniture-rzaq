const knex = require("knex");
const bcrypt = require("bcryptjs");
const path = require("path");

const DB_PATH = process.env.NODE_ENV === "production"
  ? "/app/database.sqlite"
  : path.join(__dirname, "database.sqlite");

const db = knex({
  client: "sqlite3",
  connection: { filename: DB_PATH },
  useNullAsDefault: true,
});

async function initDB() {
  const hasAdmins = await db.schema.hasTable("admins");
  if (!hasAdmins) {
    await db.schema.createTable("admins", (t) => {
      t.increments("id"); t.string("email").unique().notNullable();
      t.string("password").notNullable(); t.timestamp("created_at").defaultTo(db.fn.now());
    });
  }
  const hasCats = await db.schema.hasTable("categories");
  if (!hasCats) {
    await db.schema.createTable("categories", (t) => {
      t.increments("id"); t.string("name").notNullable();
      t.string("icon").defaultTo("🛋️"); t.timestamp("created_at").defaultTo(db.fn.now());
    });
  }
  const hasProds = await db.schema.hasTable("products");
  if (!hasProds) {
    await db.schema.createTable("products", (t) => {
      t.increments("id"); t.string("name").notNullable(); t.text("description");
      t.float("price").defaultTo(0); t.integer("category_id");
      t.integer("featured").defaultTo(0); t.integer("in_stock").defaultTo(1);
      t.timestamp("created_at").defaultTo(db.fn.now()); t.timestamp("updated_at").defaultTo(db.fn.now());
    });
  }
  const hasImgs = await db.schema.hasTable("product_images");
  if (!hasImgs) {
    await db.schema.createTable("product_images", (t) => {
      t.increments("id"); t.integer("product_id").notNullable();
      t.string("filename").notNullable(); t.string("url").notNullable();
      t.integer("is_primary").defaultTo(0); t.integer("sort_order").defaultTo(0);
      t.timestamp("created_at").defaultTo(db.fn.now());
    });
  }
  const hasInfo = await db.schema.hasTable("store_info");
  if (!hasInfo) {
    await db.schema.createTable("store_info", (t) => {
      t.increments("id"); t.string("key").unique().notNullable(); t.text("value");
    });
  }
  const admin = await db("admins").first();
  if (!admin) {
    const email = process.env.ADMIN_EMAIL || "admin@aleissawi.com";
    const password = process.env.ADMIN_PASSWORD || "Admin@2024";
    const hashed = bcrypt.hashSync(password, 12);
    await db("admins").insert({ email, password: hashed });
    console.log("✅ Admin created: " + email);
  }
  const catCount = await db("categories").count("id as cnt").first();
  if (catCount.cnt === 0) {
    await db("categories").insert([
      { name: "غرف النوم", icon: "🛏️" }, { name: "غرف الجلوس", icon: "🛋️" },
      { name: "غرف الطعام", icon: "🍽️" }, { name: "المكاتب", icon: "💼" },
      { name: "الأطفال", icon: "🧸" }, { name: "المطابخ", icon: "🍳" },
    ]);
  }
  const infoCount = await db("store_info").count("id as cnt").first();
  if (infoCount.cnt === 0) {
    await db("store_info").insert([
      { key: "name", value: "عبد الرزاق العيساوي" },
      { key: "tagline", value: "الأثاث الفاخر لمنزلك الجميل" },
      { key: "phone", value: "07801234567" }, { key: "whatsapp", value: "07801234567" },
      { key: "address", value: "العراق، الرمادي، شارع الحبانية" },
      { key: "workHours", value: "السبت - الخميس: 9 صباحاً - 9 مساءً" },
      { key: "facebook", value: "#" }, { key: "instagram", value: "#" },
    ]);
  }
  console.log("✅ Database initialized");
}

module.exports = { db, initDB };
