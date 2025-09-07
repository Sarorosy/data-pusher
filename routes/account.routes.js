const express = require("express");
const accountController = require("../controllers/account.controller");
const { authenticate, authorize } = require("../middlewares/auth");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Accounts
 *   description: Account management
 */

/**
 * @swagger
 * /accounts:
 *   post:
 *     summary: Create a new account (Admin only)
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               account_name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Account created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post("/", authenticate, authorize(["Admin"]), accountController.createAccount);

/**
 * @swagger
 * /accounts/{id}:
 *   delete:
 *     summary: Delete an account (Admin only)
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Account ID
 *     responses:
 *       200:
 *         description: Account deleted successfully
 */
router.delete("/:id", authenticate, authorize(["Admin"]), accountController.deleteAccount);

/**
 * @swagger
 * /accounts:
 *   get:
 *     summary: Get all accounts (Admin and Normal)
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of accounts
 */
router.get("/", authenticate, authorize(["Admin", "Normal"]), accountController.getAccounts);

/**
 * @swagger
 * /accounts/{id}:
 *   put:
 *     summary: Update an account (Admin and Normal)
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Account ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               account_name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Account updated successfully
 */
router.put("/:id", authenticate, authorize(["Admin", "Normal"]), accountController.updateAccount);

module.exports = router;
