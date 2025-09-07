const express = require("express");
const logController = require("../controllers/log.controller");
const { authenticate, authorize } = require("../middlewares/auth");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: Logs management (read-only)
 */

/**
 * @swagger
 * /logs:
 *   get:
 *     summary: Get system logs (Admin and Normal)
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of logs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   message:
 *                     type: string
 *                   level:
 *                     type: string
 *                     example: info
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *       403:
 *         description: Forbidden - Insufficient role permissions
 */
router.get("/", authenticate, authorize(["Admin", "Normal"]), logController.getLogs);

module.exports = router;
