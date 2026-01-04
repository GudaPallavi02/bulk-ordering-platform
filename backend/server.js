const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
app.use(cors());
app.use(express.json());

/* ✅ ROOT ROUTE (OPTIONAL) */
app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* PRODUCTS */
app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", (err, rows) => {
    res.json(rows);
  });
});

/* PLACE ORDER */
app.post("/orders", (req, res) => {
  const { buyer_name, product_name, quantity, address } = req.body;

  db.run(
    `INSERT INTO orders (buyer_name, product_name, quantity, address)
     VALUES (?, ?, ?, ?)`,
    [buyer_name, product_name, quantity, address],
    function () {
      res.json({ orderId: this.lastID });
    }
  );
});

/* TRACK ORDER */
app.get("/orders/:id", (req, res) => {
  db.get(
    "SELECT * FROM orders WHERE id = ?",
    [req.params.id],
    (err, row) => {
      res.json(row);
    }
  );
});

/* ADMIN - VIEW ORDERS */
app.get("/admin/orders", (req, res) => {
  db.all("SELECT * FROM orders", (err, rows) => {
    res.json(rows);
  });
});

/* ADMIN - UPDATE STATUS */
app.put("/admin/orders/:id", (req, res) => {
  db.run(
    "UPDATE orders SET status = 'Delivered' WHERE id = ?",
    [req.params.id],
    () => res.json({ success: true })
  );
});

/* 🚀 START SERVER (ALWAYS LAST) */
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
