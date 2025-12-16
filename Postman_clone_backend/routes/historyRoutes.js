const express = require("express");
const router = express.Router();
const historyController = require("../controllers/historyController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: History
 *   description: API for managing request execution history
 */

/**
 * @swagger
 * /history:
 *   post:
 *     summary: Add a new history record
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               request_id:
 *                 type: string
 *                 example: "673012af3b9a9b31d92c54ef"
 *               workspace_id:
 *                 type: string
 *                 example: "673012b53b9a9b31d92c5511"
 *               method:
 *                 type: string
 *                 example: "POST"
 *               endpoint:
 *                 type: string
 *                 example: "/api/v1/user/login"
 *               status_code:
 *                 type: number
 *                 example: 200
 *               response_time:
 *                 type: number
 *                 example: 145
 *               response_body:
 *                 type: object
 *                 example: { message: "Login Success" }
 *     responses:
 *       201:
 *         description: History record created successfully
 *       400:
 *         description: Invalid request
 */
router.post("/history", authenticateToken, historyController.addHistory);


/**
 * @swagger
 * /history:
 *   get:
 *     summary: Get all history records for logged in user
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all history records
 */
router.get("/history", authenticateToken, historyController.getAllHistory);


/**
 * @swagger
 * /history/request/{request_id}:
 *   get:
 *     summary: Get history by request ID
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: request_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request ID
 *     responses:
 *       200:
 *         description: History for given request ID
 *       404:
 *         description: No history found
 */
router.get("/history/request/:request_id", authenticateToken, historyController.getHistoryByRequest);


/**
 * @swagger
 * /history/{id}:
 *   delete:
 *     summary: Delete a history record by ID
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: History record ID
 *     responses:
 *       200:
 *         description: History deleted successfully
 *       404:
 *         description: History record not found
 */
router.delete("/history/:id", authenticateToken, historyController.deleteHistory);

module.exports = router;
