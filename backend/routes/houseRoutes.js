const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const verifyToken = require("../middleware/authMiddleware");
const {
  getAllHouses,
  getHouseById,
  addHouse,
  updateHouse,
  deleteHouse,
} = require("../controllers/houseController");

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// Public routes
router.get("/", getAllHouses);
router.get("/:id", getHouseById);

// Protected routes (need login token)
router.post("/", verifyToken, upload.single("image"), addHouse);
router.put("/:id", verifyToken, upload.single("image"), updateHouse);
router.delete("/:id", verifyToken, deleteHouse);

module.exports = router;