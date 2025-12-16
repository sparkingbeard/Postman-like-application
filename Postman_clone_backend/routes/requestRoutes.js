const express = require("express");
const router = express.Router();
const requestController = require("../controllers/requestController");
const authenticateToken = require("../middleware/authMiddleware");
const { getRequestsByCollection } = require("../services/requestService");

/**
 * @swagger
 * tags:
 *   name: Requests
 *   description: Manage API requests inside a collection
 */

/**
 * @swagger
 * /requests:
 *   post:
 *     summary: Create a new request
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               collection_id:
 *                 type: string
 *                 example: "673012af3b9a9b31d92c54ef"
 *               name:
 *                 type: string
 *                 example: "User Login Request"
 *               method:
 *                 type: string
 *                 example: "POST"
 *                 enum: [GET, POST, PUT, DELETE, PATCH]
 *               endpoint:
 *                 type: string
 *                 example: "/api/v1/user/login"
 *     responses:
 *       201:
 *         description: Request created successfully
 *       400:
 *         description: Invalid input
 */
router.post("/requests/:collection_id", authenticateToken, requestController.createRequest);


/**
 * @swagger
 * /requests/collection/{collection_id}:
 *   get:
 *     summary: Get all requests inside a collection
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: collection_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Collection ID
 *     responses:
 *       200:
 *         description: List of requests
 *       404:
 *         description: Collection not found
 */
router.get("/requests/collection/:collection_id", authenticateToken, requestController.getRequestsByCollection);


/**
 * @swagger
 * /requests/{id}:
 *   get:
 *     summary: Get a request by ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request ID
 *     responses:
 *       200:
 *         description: Request details
 *       404:
 *         description: Request not found
 */
router.get("/requests/:id", authenticateToken, requestController.getRequestById);


/**
 * @swagger
 * /requests/{id}:
 *   put:
 *     summary: Update a request by ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Request Name"
 *               method:
 *                 type: string
 *                 example: "PUT"
 *               endpoint:
 *                 type: string
 *                 example: "/api/v1/user/update"
 *     responses:
 *       200:
 *         description: Request updated successfully
 *       404:
 *         description: Request not found
 */
router.put("/requests/:id", authenticateToken, requestController.updateRequest);


/**
 * @swagger
 * /requests/{id}:
 *   delete:
 *     summary: Delete a request by ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Request ID
 *     responses:
 *       200:
 *         description: Request deleted successfully
 *       404:
 *         description: Request not found
 */
router.delete("/requests/:id", authenticateToken, requestController.deleteRequest);

router.post("/collections/:collection_id/requests", authenticateToken, requestController.createRequest);

router.get("/collections/:collection_id/requests", authenticateToken, requestController.getRequestsByCollection);

module.exports = router;
