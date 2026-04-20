const express = require("express");
const {
  registerUser,
  authUser,
  allUsers,
  getCloudinarySignature,
  updateUserProfile,
} = require("../controllers/userControllers");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/cloudinary-signature", getCloudinarySignature);
router.route("/").get(protect, allUsers);
router.route("/").post(registerUser);
router.route("/profile").put(protect, updateUserProfile);
router.post("/login", authUser);

module.exports = router;
