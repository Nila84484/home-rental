const db = require("../config/db");

// GET /api/houses  -> public, list all houses (for home page)
exports.getAllHouses = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM houses ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/houses/:id -> single house
exports.getHouseById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM houses WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "House not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/houses -> protected, add new house
exports.addHouse = async (req, res) => {
  try {
    const { title, address, rooms, price, type, description } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !address || !rooms || !price) {
      return res.status(400).json({ message: "Title, address, rooms and price are required" });
    }

    const [result] = await db.query(
      `INSERT INTO houses (title, address, rooms, price, type, description, image)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, address, rooms, price, type || "Rent", description || "", image]
    );

    res.status(201).json({ message: "House added successfully", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/houses/:id -> protected, update house
exports.updateHouse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, address, rooms, price, type, description } = req.body;

    const [existingRows] = await db.query("SELECT * FROM houses WHERE id = ?", [id]);
    if (existingRows.length === 0) {
      return res.status(404).json({ message: "House not found" });
    }

    // keep old image if no new file uploaded
    const image = req.file ? req.file.filename : existingRows[0].image;

    await db.query(
      `UPDATE houses SET title=?, address=?, rooms=?, price=?, type=?, description=?, image=?
       WHERE id=?`,
      [title, address, rooms, price, type, description, image, id]
    );

    res.json({ message: "House updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/houses/:id -> protected, delete house
exports.deleteHouse = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM houses WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "House not found" });
    }

    res.json({ message: "House deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};