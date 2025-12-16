const workspaceService = require("../services/workspaceService");

async function createWorkspace(req, res) {
  try {
    const workspace = await workspaceService.createWorkspace(req.body);
    res.status(201).json({ message: "Workspace created", workspace });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getAllWorkspaces(req, res) {
  try {
    const workspaces = await workspaceService.getAllWorkspaces();
    res.json(workspaces);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getWorkspaceById(req, res) {
  try {
    const workspace = await workspaceService.getWorkspaceById(req.params.id);
    res.json(workspace);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

async function updateWorkspace(req, res) {
  try {
    const workspace = await workspaceService.updateWorkspace(req.params.id, req.body);
    res.json({ message: "Workspace updated", workspace });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteWorkspace(req, res) {
  try {
    const result = await workspaceService.deleteWorkspace(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createWorkspace,
  getAllWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
};
