const express = require("express");
const destinationController = require("../controllers/destination.controller");
const { authenticate, authorize } = require("../middlewares/auth");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Destinations
 *   description: Manage destinations for accounts
 */

/**
 * @swagger
 * /destinations:
 *   post:
 *     summary: Create a new destination (Admin only)
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               account_id:
 *                 type: integer
 *               url:
 *                 type: string
 *               method:
 *                 type: string
 *                 enum: [GET, POST, PUT, DELETE]
 *               headers:
 *                 type: object
 *                 additionalProperties:
 *                   type: string
 *             required:
 *               - account_id
 *               - url
 *               - method
 *               - headers
 *     responses:
 *       200:
 *         description: Destination created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post("/", authenticate, authorize(["Admin"]), destinationController.createDestination);

/**
 * @swagger
 * /destinations/{id}:
 *   delete:
 *     summary: Delete a destination (Admin only)
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Destination ID
 *     responses:
 *       200:
 *         description: Destination deleted successfully
 */
router.delete("/:id", authenticate, authorize(["Admin"]), destinationController.deleteDestination);

/**
 * @swagger
 * /destinations:
 *   get:
 *     summary: Get all destinations (Admin and Normal)
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of destinations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.get("/", authenticate, authorize(["Admin", "Normal"]), destinationController.getDestinations);

/**
 * @swagger
 * /destinations/{id}:
 *   put:
 *     summary: Update a destination (Admin and Normal)
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Destination ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               url:
 *                 type: string
 *               method:
 *                 type: string
 *                 enum: [GET, POST, PUT, DELETE]
 *               headers:
 *                 type: object
 *                 additionalProperties:
 *                   type: string
 *     responses:
 *       200:
 *         description: Destination updated successfully
 */
router.put("/:id", authenticate, authorize(["Admin", "Normal"]), destinationController.updateDestination);


/**
 * @swagger
 * /destinations/account/{account_id}:
 *   get:
 *     summary: Get destinations by Account ID (Admin and Normal)
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: account_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Account ID
 *     responses:
 *       200:
 *         description: List of destinations for the given account
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get(
  "/account/:account_id",
  authenticate,
  authorize(["Admin", "Normal"]),
  destinationController.getDestinationsByAccountId
);

module.exports = router;
