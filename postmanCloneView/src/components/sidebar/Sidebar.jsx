import React, { useState } from 'react'
import Collections from './Collections'
import Environments from './Environments'
import History from './History'

function Sidebar({activeWorkspace, workspaces, onAddRequest}) {
  const [activeTab, setActiveTab] = useState('Collections');
  return (
    <div className='h-full w-full'>
      <div className="topbar h-10 border-b border-gray-200 flex justify-between items-center px-2">
        <div className='text-sm tracking-tighter hover:text-blue-500'>{activeWorkspace? `Workspace: ${workspaces.find((w)=> w.workspace_id === activeWorkspace)?.name}`: "No Workspace Selected"}</div>
        <div className='flex gap-2'>
          <div className='bg-[#EDEDED] text-sm px-2 py-0.5 rounded cursor-pointer'>New</div>
          <div className='bg-[#EDEDED] text-sm px-2 py-0.5 rounded cursor-pointer'>Import</div>
        </div>
      </div>
      <div className="container h-full flex">
        {/* left-navbar-sm */}
        <div className="px-4 bg-[#F9F9F9] border-r border-gray-200 h-full flex flex-col items-center py-4 space-y-4">
          <button onClick={() => setActiveTab('Collections')}
            className={`p-2 w-full rounded ${activeTab === 'Collections' ? 'bg-gray-300' : ''}`}>
            Collections
          </button>
          <button onClick={() => setActiveTab('Environments')}
            className={`p-2 w-full rounded ${activeTab === 'Environments' ? 'bg-gray-300' : ''}`}>
            Environments
          </button>
          <button onClick={() => setActiveTab('History')}
            className={`p-2 w-full rounded ${activeTab === 'History' ? 'bg-gray-300' : ''}`}>
            History
          </button>
        </div>
        {/* Sidebar-Content */}
        <div className="w-full flex flex-row">
          {activeTab === 'Collections' && <Collections activeWorkspace={activeWorkspace} onAddRequest ={onAddRequest}  />}
          {activeTab === 'Environments' && <Environments/>}
          {activeTab === 'History' && <History/>}
        </div>
      </div>

    </div>
  )
}

export default Sidebar