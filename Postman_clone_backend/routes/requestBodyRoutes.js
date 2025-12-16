const express = require("express");
const router = express.Router();
const bodyController = require("../controllers/requestBodyController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Request Body
 *   description: Manage request bodies for API requests
 */

/**
 * @swagger
 * /bodies:
 *   post:
 *     summary: Create request body for a request
 *     tags: [Request Body]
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
 *               type:
 *                 type: string
 *                 example: "raw"
 *                 enum: [raw, form-data, x-www-form-urlencoded]
 *               content:
 *                 type: object
 *                 example: { username: "admin", password: "12345" }
 *     responses:
 *       201:
 *         description: Request body created successfully
 *       400:
 *         description: Invalid data
 */
router.post("/bodies", authenticateToken, bodyController.createRequestBody);


/**
 * @swagger
 * /bodies/request/{request_id}:
 *   get:
 *     summary: Get request body by request ID
 *     tags: [Request Body]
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
 *         description: Request body fetched
 *       404:
 *         description: No body found for request
 */
router.get("/bodies/request/:request_id", authenticateToken, bodyController.getBodyByRequest);


/**
 * @swagger
 * /bodies/{id}:
 *   put:
 *     summary: Update request body by ID
 *     tags: [Request Body]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request body ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 example: "raw"
 *                 enum: [raw, form-data, x-www-form-urlencoded]
 *               content:
 *                 type: object
 *                 example: { username: "updatedUser", password: "newPass123" }
 *     responses:
 *       200:
 *         description: Request body updated successfully
 *       404:
 *         description: Request body not found
 */
router.put("/bodies/:id", authenticateToken, bodyController.updateRequestBody);


/**
 * @swagger
 * /bodies/{id}:
 *   delete:
 *     summary: Delete request body by ID
 *     tags: [Request Body]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request body ID
 *     responses:
 *       200:
 *         description: Request body deleted successfully
 *       404:
 *         description: Request body not found
 */
router.delete("/bodies/:id", authenticateToken, bodyController.deleteRequestBody);

module.exports = router;
