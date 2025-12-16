const Collection = require("../models/Collection");
const Request = require("../models/Request");

async function createCollection(data) {
  return await Collection.create(data);
}

async function getCollectionsByWorkspace(workspace_id) {
  console.log("this is workspace id: ", workspace_id);
  try {
     const testCollections =Collection.findAll({
      where: { workspace_id },
      // include: [
      //   { model: Request, as: "requests" }
      // ]
    });
    console.log("this is testCollections: ", testCollections);
    return testCollections;

  } catch (error) {
    console.error("error in getCollectionsByWorkspace service", error);
    throw error;
  }

}

async function getCollectionById(id) {
  const collection = await Collection.findByPk(id);
  return collection;
}

async function updateCollection(id, data) {
  const collection = await Collection.findByPk(id);
  if (!collection) throw new Error("Collection not found");
  await collection.update(data);
  return collection;
}

async function deleteCollection(id) {
  const collection = await Collection.findByPk(id);
  if (!collection) throw new Error("Collection not found");
  await collection.destroy();
  return { message: "Collection deleted successfully" };
}

module.exports = {
  createCollection,
  getCollectionsByWorkspace,
  getCollectionById,
  updateCollection,
  deleteCollection,
};
