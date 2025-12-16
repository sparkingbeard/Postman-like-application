const express = require("express");
const router = express.Router();
const workspaceController = require("../controllers/workspaceController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Workspaces
 *   description: Manage user workspaces
 */

/**
 * @swagger
 * /workspaces:
 *   post:
 *     summary: Create a new workspace
 *     tags: [Workspaces]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "My API Workspace"
 *               description:
 *                 type: string
 *                 example: "Workspace for managing API development requests"
 *     responses:
 *       201:
 *         description: Workspace created successfully
 *       400:
 *         description: Invalid input
 */
router.post("/workspaces", authenticateToken, workspaceController.createWorkspace);


/**
 * @swagger
 * /workspaces:
 *   get:
 *     summary: Get all workspaces of logged in user
 *     tags: [Workspaces]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of workspaces
 */
router.get("/workspaces", authenticateToken, workspaceController.getAllWorkspaces);


/**
 * @swagger
 * /workspaces/{id}:
 *   get:
 *     summary: Get a workspace by ID
 *     tags: [Workspaces]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *     responses:
 *       200:
 *         description: Workspace details
 *       404:
 *         description: Workspace not found
 */
router.get("/workspaces/:id", authenticateToken, workspaceController.getWorkspaceById);


/**
 * @swagger
 * /workspaces/{id}:
 *   put:
 *     summary: Update a workspace
 *     tags: [Workspaces]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Workspace Name"
 *               description:
 *                 type: string
 *                 example: "Updated description of the workspace"
 *     responses:
 *       200:
 *         description: Workspace updated successfully
 *       404:
 *         description: Workspace not found
 */
router.put("/workspaces/:id", authenticateToken, workspaceController.updateWorkspace);


/**
 * @swagger
 * /workspaces/{id}:
 *   delete:
 *     summary: Delete a workspace
 *     tags: [Workspaces]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *     responses:
 *       200:
 *         description: Workspace deleted successfully
 *       404:
 *         description: Workspace not found
 */
router.delete("/workspaces/:id", authenticateToken, workspaceController.deleteWorkspace);

module.exports = router;
