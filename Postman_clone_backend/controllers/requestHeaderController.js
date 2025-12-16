const requestHeaderService = require("../services/requestHeaderService");

async function createRequestHeader(req, res) {
  try {
    const header = await requestHeaderService.createRequestHeader(req.body);
    res.status(201).json({ message: "Header created", header });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getHeadersByRequest(req, res) {
  try {
    const headers = await requestHeaderService.getHeadersByRequest(req.params.request_id);
    res.json(headers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateRequestHeader(req, res) {
  try {
    const header = await requestHeaderService.updateRequestHeader(req.params.id, req.body);
    res.json({ message: "Header updated", header });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteRequestHeader(req, res) {
  try {
    const result = await requestHeaderService.deleteRequestHeader(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createRequestHeader,
  getHeadersByRequest,
  updateRequestHeader,
  deleteRequestHeader,
};
