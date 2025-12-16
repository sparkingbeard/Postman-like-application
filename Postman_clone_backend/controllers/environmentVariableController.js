const envVarService = require("../services/environmentVariableService");

async function createVariable(req, res) {
  try {
    const variable = await envVarService.createVariable(req.body);
    res.status(201).json({ message: "Variable created", variable });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getVariablesByEnv(req, res) {
  try {
    const variables = await envVarService.getVariablesByEnv(req.params.env_id);
    res.json(variables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateVariable(req, res) {
  try {
    const variable = await envVarService.updateVariable(req.params.id, req.body);
    res.json({ message: "Variable updated", variable });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteVariable(req, res) {
  try {
    const result = await envVarService.deleteVariable(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createVariable,
  getVariablesByEnv,
  updateVariable,
  deleteVariable,
};
