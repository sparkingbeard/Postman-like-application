const EnvironmentVariable = require("../models/EnvironmentVariable");

async function createVariable(data) {
  return await EnvironmentVariable.create(data);
}

async function getVariablesByEnv(env_id) {
  return await EnvironmentVariable.findAll({ where: { env_id } });
}

async function updateVariable(id, data) {
  const variable = await EnvironmentVariable.findByPk(id);
  if (!variable) throw new Error("Variable not found");
  await variable.update(data);
  return variable;
}

async function deleteVariable(id) {
  const variable = await EnvironmentVariable.findByPk(id);
  if (!variable) throw new Error("Variable not found");
  await variable.destroy();
  return { message: "Variable deleted successfully" };
}

module.exports = {
  createVariable,
  getVariablesByEnv,
  updateVariable,
  deleteVariable,
};
