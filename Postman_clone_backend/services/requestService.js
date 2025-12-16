const Request = require("../models/Request");

async function createRequest(data) {
  return await Request.create(data);
}

async function getRequestsByCollection(collection_id) {
  return await Request.findAll({ where: { collection_id } });
}

async function getRequestById(id) {
  const request = await Request.findByPk(id);
  return request;
}

async function updateRequest(id, data) {
  const request = await Request.findByPk(id);
  if (!request) throw new Error("Request not found");
  await request.update(data);
  return request;
}

async function deleteRequest(id) {
  const request = await Request.findByPk(id);
  if (!request) throw new Error("Request not found");
  await request.destroy();
  return { message: "Request deleted successfully" };
}

module.exports = {
  createRequest,
  getRequestsByCollection,
  getRequestById,
  updateRequest,
  deleteRequest,
};
