const express = require("express");
const { body } = require("express-validator");
const memberController = require("../controllers/member.controller");
const { authenticate, authorize } = require("../middlewares/auth");

const router = express.Router();

// member.routes.js
router.post("/", authenticate, authorize(["Admin"]), memberController.addMember); // admin only
router.delete("/:id", authenticate, authorize(["Admin"]), memberController.removeMember); // admin only

router.get("/", authenticate, authorize(["Admin", "Normal"]), memberController.getMembers); // read-only



module.exports = router;