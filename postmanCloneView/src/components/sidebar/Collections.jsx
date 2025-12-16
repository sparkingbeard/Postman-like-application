import { useEffect, useState } from "react";
import { createCollection, deleteById, getCollectionsByWorkspace, updateCollectionById } from "../../services/collections"
import axios from "axios";
import { fetchAllRequestsByCollection } from "../../services/request";

function Collections({ activeWorkspace, onAddRequest }) {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCollection, setNewCollection] = useState(
    {
      name: "",
      description: ""
    }
  );
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const [expanded, setExpanded] = useState(null);
  const [requestsMap, setRequestsMap] = useState({});

  const handleCreateCollection = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await createCollection(newCollection, activeWorkspace);
      setNewCollection({ name: "", description: "" })
      setShowCreateModal(false);

      const resp = await getCollectionsByWorkspace(activeWorkspace);
      setCollections(resp.data || []);

    } catch (error) {
      console.error("Error creating collection: ", error);
    } finally {

      setLoading(false);
    }

  }

  useEffect(() => {
    const fetchAllCollections = async () => {
      if (!activeWorkspace) return; // this means no workspace is selected
      setLoading(true);
      try {
        const res = await getCollectionsByWorkspace(activeWorkspace);
        setCollections(res.data || []);
      } catch (error) {
        console.error("Error fetching collections: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllCollections();
  }, [activeWorkspace]);

  const fetchAllRequestsInCollection = async (id) => {
    try {
      const res = await fetchAllRequestsByCollection(id);
      console.log(res.data);
      setRequestsMap(prev => ({...prev, [id]: res.data}));
    } catch (error) {
      console.error("error fetching requests", error);
    }
  }

  const handleDelete = async (collection_id) => {
    try {
      if (!window.confirm("are you sure?")) return;
      await deleteById(collection_id);
      setCollections((prev) => prev.filter((collection) => collection.collection_id !== collection_id));
    } catch (error) {
      console.error("Error deleting collection: ", error);
    }
  }

  const startRename = (collection) => {
    setEditingId(collection.collection_id);
    setEditName(collection.name);
  };
  const saveRename = async (editName, editingId) => {
    if (!editName.trim()) {
      setEditingId(null);
      return;
    }
    try {
      const res = await updateCollectionById(editingId, { name: editName });
      console.log(res.data);
      setEditingId(null);


      const resp = await getCollectionsByWorkspace(activeWorkspace);
      setCollections(resp.data || []);

    } catch (error) {
      console.error("Error renaming collection: ", error);
    }
  }

  if (!activeWorkspace) {
    return (
      <div className="p-4 text-gray-500 text-sm">
        Please select a workspace to view its collections.
      </div>
    );
  }



  return (
    <div>
      <div className="topbar flex gap-2 px-3 py-2">
        <button className="hover:bg-[#EDEDED] px-1 py-0.5 text-3xl text-gray-400 "
          onClick={() => setShowCreateModal(true)}
        >
          +
        </button>
        <input className='w-full searchBar border border-solid border-gray-200 hover:border-gray-500 px-2 py-1.5 text-[#6B6B7E] text-sm' type="text" placeholder=' 🔍 Search Postman' />
      </div>
      {/* collection list logic */}
      {loading ? (
        <p className="text-gray-500 text-sm">Loading collections...</p>
      ) : collections.length > 0 ? (

        <div className="container">
          {collections.map((collection) => (
            <div key={collection.collection_id}
              className="mb-2"
            >
              {/* collection header */}
              <div className="px-3 py-2 border border-gray-200 rounded hover:bg-gray-100 cursor-pointer flex justify-between items-center"
                onClick={() =>
                  setExpanded((prev) => (prev === collection.collection_id ? null : collection.collection_id))
                }
              >
                {editingId === collection.collection_id ? (
                  <input
                    className="border p-1 w-full text-sm"
                    value={editName}
                    autoFocus
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => saveRename(editName, editingId)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveRename(editName, editingId);
                      if (e.key === "Escape") setEditingId(null);
                    }}
                  />
                ) : (
                  <div className="text-sm flex justify-between w-full">
                    <span>{collection.name}</span>
                    <div className="flex gap-2 items-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddRequest(collection.collection_id);
                        }}
                        className="text-2xl font-bold hover:cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          startRename(collection);
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(collection.collection_id);
                        }}
                      >
                        🗑️
                      </button>
                      <span
                        onClick={(e) =>{
                          e.stopPropagation();
                          setExpanded((prev) =>{
                           const newValue = prev === collection.collection_id? null: collection.collection_id;
                           if(newValue){
                            fetchAllRequestsInCollection(collection.collection_id);
                          }
                          return newValue;
                          });
                        }
                      }
                      >
                        {expanded === collection.collection_id ? "▼" : "▶"}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* requests list inside collections */}
              {expanded === collection.collection_id && (
                <div className="ml-6 mt-2">
                  {requestsMap[collection.collection_id] && requestsMap[collection.collection_id].length > 0 ? (
                    requestsMap[collection.collection_id].map((req) => (
                      <div
                        key={req.request_id}
                        className="px-2 py-1 text-xs hover:bg-blue-100 rounded cursor-pointer flex justify-between"
                        onClick={() => onAddRequest(req)}
                      >
                        <span className="font-bold">{req.method}</span>
                        <span>{req.url}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500">No requests</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-sm">No collections found.</p>
      )
      }

      {/* modal form to create collections logic */}
      {
        showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-20">
            <div className="bg-white p-5 rounded shadow-lg w-80">
              <h2 className="text-lg font-semibold mb-3">Create Collection</h2>
              <form onSubmit={handleCreateCollection}>
                <input
                  type="text"
                  placeholder="Collection Name"
                  value={newCollection.name}
                  onChange={(e) =>
                    setNewCollection({ ...newCollection, name: e.target.value })
                  }
                  className="border border-gray-300 w-full px-2 py-1 mb-2 rounded"
                  required
                />
                <textarea
                  placeholder="Description (optional)"
                  value={newCollection.description}
                  onChange={(e) =>
                    setNewCollection({
                      ...newCollection,
                      description: e.target.value,
                    })
                  }
                  className="border border-gray-300 w-full px-2 py-1 mb-3 rounded"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )
      }
    </div >
  );
}

export default Collections;
