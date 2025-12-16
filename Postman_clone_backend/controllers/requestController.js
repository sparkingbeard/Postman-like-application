const requestService = require("../services/requestService");

async function createRequest(req, res) {
  try {
    const request = await requestService.createRequest({...req.body, collection_id: req.params.collection_id});
    res.status(201).json({ message: "Request created", request });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getRequestsByCollection(req, res) {
  try {
    const requests = await requestService.getRequestsByCollection(req.params.collection_id);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getRequestById(req, res) {
  try {
    const request = await requestService.getRequestById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    res.json(request);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateRequest(req, res) {
  try {
    const request = await requestService.updateRequest(req.params.id, req.body);
    res.json({ message: "Request updated", request });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteRequest(req, res) {
  try {
    const result = await requestService.deleteRequest(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  createRequest,
  getRequestsByCollection,
  getRequestById,
  updateRequest,
  deleteRequest,
};
