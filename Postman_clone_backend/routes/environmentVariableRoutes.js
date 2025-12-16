const express = require("express");
const router = express.Router();
const envVarController = require("../controllers/environmentVariableController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Environment Variables
 *   description: API to manage environment variable entries
 */

/**
 * @swagger
 * /variables:
 *   post:
 *     summary: Create a new environment variable
 *     tags: [Environment Variables]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               env_id:
 *                 type: string
 *                 example: "673012af3b9a9b31d92c54ef"
 *               key:
 *                 type: string
 *                 example: "API_URL"
 *               value:
 *                 type: string
 *                 example: "http://localhost:5000"
 *     responses:
 *       201:
 *         description: Variable created successfully
 *       400:
 *         description: Invalid request
 */
router.post("environments/:environment_id/variables", authenticateToken, envVarController.createVariable);


/**
 * @swagger
 * /variables/env/{env_id}:
 *   get:
 *     summary: Get variables by environment ID
 *     tags: [Environment Variables]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: env_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Environment ID
 *     responses:
 *       200:
 *         description: List of environment variables
 *       404:
 *         description: Environment not found
 */
router.get("/environment/:environment_id/variables", authenticateToken, envVarController.getVariablesByEnv);


/**
 * @swagger
 * /variables/{id}:
 *   put:
 *     summary: Update environment variable by ID
 *     tags: [Environment Variables]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Variable ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               key:
 *                 type: string
 *                 example: "API_KEY"
 *               value:
 *                 type: string
 *                 example: "newKey12345"
 *     responses:
 *       200:
 *         description: Variable updated successfully
 *       404:
 *         description: Variable not found
 */
router.put("/variables/:id", authenticateToken, envVarController.updateVariable);


/**
 * @swagger
 * /variables/{id}:
 *   delete:
 *     summary: Delete environment variable by ID
 *     tags: [Environment Variables]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Variable ID
 *     responses:
 *       200:
 *         description: Variable deleted successfully
 *       404:
 *         description: Variable not found
 */
router.delete("/variables/:id", authenticateToken, envVarController.deleteVariable);

module.exports = router;
