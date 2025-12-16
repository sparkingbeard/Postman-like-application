const environmentService = require("../services/environmentService");

async function createEnvironment(req, res) {
  try {
    const env = await environmentService.createEnvironment(req.body);
    res.status(201).json({ message: "Environment created", env });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getEnvironmentsByWorkspace(req, res) {
  try {
    const envs = await environmentService.getEnvironmentsByWorkspace(req.params.workspace_id);
    res.json(envs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateEnvironment(req, res) {
  try {
    const env = await environmentService.updateEnvironment(req.params.id, req.body);
    res.json({ message: "Environment updated", env });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteEnvironment(req, res) {
  try {
    const result = await environmentService.deleteEnvironment(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createEnvironment,
  getEnvironmentsByWorkspace,
  updateEnvironment,
  deleteEnvironment,
};
