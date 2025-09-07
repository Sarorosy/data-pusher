const express = require("express");
const { authenticate, authorize } = require("../middlewares/auth");
const dataController = require("../controllers/data.controller");
const { incomingDataRateLimiter } = require("../middlewares/rateLimiter");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Data
 *   description: Handle incoming event data
 */

/**
 * @swagger
 * /data/incoming_data:
 *   post:
 *     summary: Receive incoming data (public endpoint)
 *     description: >
 *       This endpoint accepts **JSON payloads** with required headers.  
 *       - Requires `CL-X-TOKEN` (app secret token) in header.  
 *       - Requires `CL-X-EVENT-ID` (unique event ID) in header.  
 *       - Payload will be queued and forwarded to destinations asynchronously.  
 *
 *       ⚡ Rate limit: **5 requests per second per account**
 *     tags: [Data]
 *     parameters:
 *       - in: header
 *         name: CL-X-TOKEN
 *         required: true
 *         schema:
 *           type: string
 *         description: Application secret token
 *       - in: header
 *         name: CL-X-EVENT-ID
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique event identifier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               user_id: 123
 *               action: "user.update"
 *               data:
 *                 name: "John Doe"
 *                 email: "john@example.com"
 *     responses:
 *       200:
 *         description: Data received and queued successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Data received
 *       400:
 *         description: Missing headers or duplicate event_id
 *       401:
 *         description: Invalid token
 *       429:
 *         description: Too many requests (rate limit exceeded)
 */
router.post("/incoming_data", incomingDataRateLimiter, dataController.receiveData);

module.exports = router;
