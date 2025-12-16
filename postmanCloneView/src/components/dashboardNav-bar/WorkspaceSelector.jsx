import { useState } from 'react'
import { createWorkspace } from '../../services/workspace';
import { jwtDecode } from "jwt-decode";

function WorkspaceSelector({ activeWorkspace, setActiveWorkspace , workspaces}) {
    
    const [showDropdown, setShowDropDown] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newWorkspaceName, setNewWorkspaceName] = useState('');

    const handleSelect = (workspace) => {
        setActiveWorkspace(workspace.workspace_id);
        setShowDropDown(false);
    }

    const handleCreateWorkspace = async () => {
        if (!newWorkspaceName.trim()) return;

        try {
            const token = localStorage.getItem('token');
            const decoded = jwtDecode(token);
            const user_id = decoded.id; //2
            const res = await createWorkspace({ name: newWorkspaceName, user_id: user_id });
            setWorkspaces((prev) => [...prev, res.data.workspace]);
            setShowCreateModal(false);
            setNewWorkspaceName('');
        } catch (error) {
            console.error("Error creating workspace", error);
        }

    }

    return (
        <div className='relative inline-block text-left'>
            {/* Workspace button */}
            <button onClick={() => setShowDropDown((prev) => !prev)}
                className='text-sm px-3 py-1 rounded flex items-center gap-1 hover:bg-[#EDEDED]'
            >
                <span>
                    {"Select Workspace"}
                </span>
                <svg
                    className={`w-4 h-4 transition-transform ${showDropdown ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {/* dropdown menu */}
            {showDropdown && (
                <div className='absolute mt-2 w-48 bg-white border border-gray-300 rounded shadow-md z-10'>
                    {workspaces.length > 0 ? (
                        workspaces.map((workspace) => (
                            <div key={workspace.workspace_id}
                                onClick={() => handleSelect(workspace)}
                                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${activeWorkspace === workspace.workspace_id ? 'bg-gray-200 font-medium' : ''
                                    }`}
                            >
                                {workspace.name}
                            </div>
                        ))
                    ) : (
                        <p className='p-2 text-gray-500 text-sm'>No Workspace Found</p>
                    )}

                    {/* divider line and create workspace button */}
                    <div className='border-t border-gray-200 mt-2'>
                        <button onClick={() => setShowCreateModal(true)}
                            className='w-full text-left px-3 py-2 text-blue-600 hover:bg-gray-100 text-sm'
                        >
                            + Create New Workspace
                        </button>
                    </div>
                </div>
            )}

            {/* create workspace modal */}
            {showCreateModal && (
                <div className='fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-20'>
                    <div className='bg-white p-5 rounded shadow-lg w-80'>
                        <h2 className="text-lg font-semibold mb-3">Create Workspace</h2>
                        <input
                            type="text"
                            placeholder="Workspace name"
                            value={newWorkspaceName}
                            onChange={(e) => setNewWorkspaceName(e.target.value)}
                            className="border border-gray-300 w-full px-3 py-2 rounded mb-4"
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                            <button onClick={handleCreateWorkspace}
                                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Create
                            </button>
                        </div>
                    </div>
                </div>

            )}
        </div>

    )
}

export default WorkspaceSelector