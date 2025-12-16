const History = require("../models/History");

async function addHistory(data) {
  return await History.create(data);
}

async function getHistoryByRequest(request_id) {
  return await History.findAll({ where: { request_id } });
}

async function getAllHistory() {
  return await History.findAll({ order: [["created_at", "DESC"]] });
}

async function deleteHistory(id) {
  const record = await History.findByPk(id);
  if (!record) throw new Error("History record not found");
  await record.destroy();
  return { message: "History deleted successfully" };
}

module.exports = {
  addHistory,
  getHistoryByRequest,
  getAllHistory,
  deleteHistory,
};
