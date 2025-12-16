const Environment = require("../models/Environment");

async function createEnvironment(data) {
  return await Environment.create(data);
}

async function getEnvironmentsByWorkspace(workspace_id) {
  return await Environment.findAll(
    { where: { workspace_id } },
    {
      include: {
        model: "environmentVariable",
        as: "environments"
      }
    }
  );
}

async function updateEnvironment(id, data) {
  const env = await Environment.findByPk(id);
  if (!env) throw new Error("Environment not found");
  await env.update(data);
  return env;
}

async function deleteEnvironment(id) {
  const env = await Environment.findByPk(id);
  if (!env) throw new Error("Environment not found");
  await env.destroy();
  return { message: "Environment deleted successfully" };
}

module.exports = {
  createEnvironment,
  getEnvironmentsByWorkspace,
  updateEnvironment,
  deleteEnvironment,
};
