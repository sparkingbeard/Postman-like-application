const Workspace = require("../models/Workspace");

async function createWorkspace(data) {
  return await Workspace.create(data);
}

async function getAllWorkspaces() {
  return await Workspace.findAll();
}

async function getWorkspaceById(id) {
  const workspace = await Workspace.findByPk(id);
  if (!workspace) throw new Error("Workspace not found");
  return workspace;
}

async function updateWorkspace(id, data) {
  const workspace = await Workspace.findByPk(id);
  if (!workspace) throw new Error("Workspace not found");
  await workspace.update(data);
  return workspace;
}

async function deleteWorkspace(id) {
  const workspace = await Workspace.findByPk(id);
  if (!workspace) throw new Error("Workspace not found");
  await workspace.destroy();
  return { message: "Workspace deleted successfully" };
}

module.exports = {
  createWorkspace,
  getAllWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
};
