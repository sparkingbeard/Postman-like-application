const express = require("express");
const router = express.Router();
const collectionController = require("../controllers/collectionController");
const authenticateToken = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags: 
 * - name: collections
 *   description: Crud operations related to collections
 */

/**
 * @swagger
 * /collections:
 *   post:
 *     summary: creates a new collection
 *     tags: [collections]
 *     security:
 *       - bearerAuth: []
 *     requestBody: 
 *       required: true
 *     responses:
 *       201:
 *         description: collection created successfully    
 */
router.post("/collections/workspace/:workspace_id", authenticateToken, collectionController.createCollection);

/**
 * @swagger
 * /collections/workspace/{workspace_id}:
 *   get:
 *     summary: Retrieves list of collections by workspace_id
 *     tags: [collections]
 *     security: 
 *       - bearerAuth: []
 *     parameters: 
 *       - in: path
 *         name: workspace_id
 *         required: true
 *         schema: 
 *           type: integer
 *     responses: 
 *       200:
 *         description: List of all collections in a particular workspace
 */
router.get("/collections/workspace/:workspace_id", authenticateToken, collectionController.getCollectionsByWorkspace);

/**
 * @swagger
 * /collections/{id}:
 *   get:
 *     summary: Retrieves collection by id
 *     tags: [collections]
 *     security: 
 *       - bearerAuth: []
 *     parameters: 
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: individual collection fetched    
 */
router.get("/collections/:id", authenticateToken, collectionController.getCollectionById);

/**
 * @swagger
 * /collections/{id}:
 *   put:
 *     summary: updates a particular collection
 *     tags: [collections]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody: 
 *       required: true
 *     responses: 
 *       200:
 *         description: collection updated successfully *         
 */
router.put("/collections/:id", authenticateToken, collectionController.updateCollection);

/**
 * @swagger
 * /collections/{id}:
 *   delete:
 *     summary: Deletes a particular collection
 *     tags: [collections]
 *     security: 
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: 
 *           type: integer
 *     responses:
 *       200:
 *         description: collection deleted successfully   
 */
router.delete("/collections/:id", authenticateToken, collectionController.deleteCollection);

module.exports = router;
