const collectionService = require("../services/collectionService");

async function createCollection(req, res) {
  try {
    const {name, description} = req.body;
    const {workspace_id} = req.params;
    const newCollection = await collectionService.createCollection({
      name,
      description,
      workspace_id
    });
    res.status(201).json({ message: "Collection created", data: newCollection });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getCollectionsByWorkspace(req, res) {
  try {
    const collections = await collectionService.getCollectionsByWorkspace(req.params.workspace_id);
    console.log("this is collectionResponse", res.json(collections));
    res.json(collections);
  } catch (err) {
    console.error("Error in getCollectionsByWorkspace", err);
    res.status(500).json({message: "Failed to fetch collections", error: err.message });
  }
}

async function getCollectionById(req, res) {
  try {
    const collection = await collectionService.getCollectionById(req.params.id);
    if (!collection) return res.status(404).json({ message: "Collection not found" });
    res.json(collection);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateCollection(req, res) {
  try {
    const collection = await collectionService.updateCollection(req.params.id, req.body);
    res.json({ message: "Collection updated", collection });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteCollection(req, res) {
  try {
    const result = await collectionService.deleteCollection(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createCollection,
  getCollectionsByWorkspace,
  getCollectionById,
  updateCollection,
  deleteCollection,
};
