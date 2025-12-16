const requestBodyService = require("../services/requestBodyService");

async function createRequestBody(req, res) {
  try {
    const body = await requestBodyService.createRequestBody(req.body);
    res.status(201).json({ message: "Request body created", body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getBodyByRequest(req, res) {
  try {
    const body = await requestBodyService.getBodyByRequest(req.params.request_id);
    res.json(body);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateRequestBody(req, res) {
  try {
    const body = await requestBodyService.updateRequestBody(req.params.id, req.body);
    res.json({ message: "Request body updated", body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteRequestBody(req, res) {
  try {
    const result = await requestBodyService.deleteRequestBody(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createRequestBody,
  getBodyByRequest,
  updateRequestBody,
  deleteRequestBody,
};
