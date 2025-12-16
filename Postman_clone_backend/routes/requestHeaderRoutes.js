const express = require("express");
const router = express.Router();
const headerController = require("../controllers/requestHeaderController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Request Headers
 *   description: Manage custom request headers for API requests
 */

/**
 * @swagger
 * /headers:
 *   post:
 *     summary: Create request headers for a request
 *     tags: [Request Headers]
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
 *               key:
 *                 type: string
 *                 example: "Authorization"
 *               value:
 *                 type: string
 *                 example: "Bearer abc123xyz"
 *     responses:
 *       201:
 *         description: Header saved successfully
 *       400:
 *         description: Invalid request
 */
router.post("/headers", authenticateToken, headerController.createRequestHeader);


/**
 * @swagger
 * /headers/request/{request_id}:
 *   get:
 *     summary: Get headers for a specific request
 *     tags: [Request Headers]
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
 *         description: Array of request headers
 *       404:
 *         description: No headers found for request
 */
router.get("/headers/request/:request_id", authenticateToken, headerController.getHeadersByRequest);


/**
 * @swagger
 * /headers/{id}:
 *   put:
 *     summary: Update a request header by ID
 *     tags: [Request Headers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Header record ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               key:
 *                 type: string
 *                 example: "Content-Type"
 *               value:
 *                 type: string
 *                 example: "application/json"
 *     responses:
 *       200:
 *         description: Header updated successfully
 *       404:
 *         description: Header not found
 */
router.put("/headers/:id", authenticateToken, headerController.updateRequestHeader);


/**
 * @swagger
 * /headers/{id}:
 *   delete:
 *     summary: Delete request header by ID
 *     tags: [Request Headers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Header record ID
 *     responses:
 *       200:
 *         description: Header deleted successfully
 *       404:
 *         description: Header not found
 */
router.delete("/headers/:id", authenticateToken, headerController.deleteRequestHeader);

module.exports = router;
