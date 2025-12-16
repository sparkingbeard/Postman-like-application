const RequestBody = require("../models/RequestBody");

async function createRequestBody(data) {
  return await RequestBody.create(data);
}

async function getBodyByRequest(request_id) {
  return await RequestBody.findOne({ where: { request_id } });
}

async function updateRequestBody(id, data) {
  const body = await RequestBody.findByPk(id);
  if (!body) throw new Error("Request body not found");
  await body.update(data);
  return body;
}

async function deleteRequestBody(id) {
  const body = await RequestBody.findByPk(id);
  if (!body) throw new Error("Request body not found");
  await body.destroy();
  return { message: "Request body deleted successfully" };
}

module.exports = {
  createRequestBody,
  getBodyByRequest,
  updateRequestBody,
  deleteRequestBody,
};
