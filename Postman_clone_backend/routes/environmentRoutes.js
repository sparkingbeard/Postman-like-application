const express = require("express");
const router = express.Router();
const envController = require("../controllers/environmentController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Environments
 *   description: API to manage environments in a workspace
 */

/**
 * @swagger
 * /environments:
 *   post:
 *     summary: Create a new environment
 *     tags: [Environments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               workspace_id:
 *                 type: string
 *                 example: "673012af3b9a9b31d92c54ef"
 *               name:
 *                 type: string
 *                 example: "Development"
 *               variables:
 *                 type: object
 *                 example: { API_URL: "http://localhost:5000", TOKEN: "abc123" }
 *     responses:
 *       201:
 *         description: Environment created successfully
 *       400:
 *         description: Invalid data
 */
router.post("/environments", authenticateToken, envController.createEnvironment);

/**
 * @swagger
 * /environments/workspace/{workspace_id}:
 *   get:
 *     summary: Get all environments for a workspace
 *     tags: [Environments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: workspace_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *     responses:
 *       200:
 *         description: List of environments for workspace
 *       404:
 *         description: Workspace not found
 */
router.get("/workspace/:workspace_id/environments", authenticateToken, envController.getEnvironmentsByWorkspace);

/**
 * @swagger
 * /environments/{id}:
 *   put:
 *     summary: Update environment by ID
 *     tags: [Environments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Environment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Production"
 *               variables:
 *                 type: object
 *                 example: { API_URL: "https://api.example.com", TOKEN: "prodToken123" }
 *     responses:
 *       200:
 *         description: Environment updated successfully
 *       400:
 *         description: Invalid request
 *       404:
 *         description: Environment not found
 */
router.put("/environments/:id", authenticateToken, envController.updateEnvironment);

/**
 * @swagger
 * /environments/{id}:
 *   delete:
 *     summary: Delete environment by ID
 *     tags: [Environments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Environment ID
 *     responses:
 *       200:
 *         description: Environment deleted successfully
 *       404:
 *         description: Environment not found
 */
router.delete("/environments/:id", authenticateToken, envController.deleteEnvironment);

module.exports = router;
