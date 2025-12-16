const RequestHeader = require("../models/RequestHeader");

async function createRequestHeader(data) {
  return await RequestHeader.create(data);
}

async function getHeadersByRequest(request_id) {
  return await RequestHeader.findAll({ where: { request_id } });
}

async function updateRequestHeader(id, data) {
  const header = await RequestHeader.findByPk(id);
  if (!header) throw new Error("Header not found");
  await header.update(data);
  return header;
}

async function deleteRequestHeader(id) {
  const header = await RequestHeader.findByPk(id);
  if (!header) throw new Error("Header not found");
  await header.destroy();
  return { message: "Header deleted successfully" };
}

module.exports = {
  createRequestHeader,
  getHeadersByRequest,
  updateRequestHeader,
  deleteRequestHeader,
};
