const historyService = require("../services/historyService");

async function addHistory(req, res) {
  try {
    const history = await historyService.addHistory(req.body);
    res.status(201).json({ message: "History added", history });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getHistoryByRequest(req, res) {
  try {
    const history = await historyService.getHistoryByRequest(req.params.request_id);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getAllHistory(req, res) {
  try {
    const history = await historyService.getAllHistory();
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteHistory(req, res) {
  try {
    const result = await historyService.deleteHistory(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  addHistory,
  getHistoryByRequest,
  getAllHistory,
  deleteHistory,
};
