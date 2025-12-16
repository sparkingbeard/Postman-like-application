import Button from '../common/Button'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faBell, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/sidebar/Sidebar'
import WorkspaceSelector from '../components/dashboardNav-bar/WorkspaceSelector';
import { useEffect, useState } from 'react';
import { getAllWorkspaces } from '../services/workspace';
import Requestpanel from '../components/requestPanel/RequestPanel'

function Dashboard() {
  const navigate = useNavigate();
  // logout logic
  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/');
  }

  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [workspaces, setWorkspaces] = useState([]);

  const [activeCollectionId, setActiveCollectionId] = useState(null);
  const [showRequestPanel, setShowRequestPanel] = useState(false);

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const res = await getAllWorkspaces();
        setWorkspaces(res.data);
      } catch (error) {
        console.error("Error occured while fetching workspaces", error);
      }
    }
    fetchWorkspaces();
  }, []);

  const onAddRequest = (id) =>{
    setActiveCollectionId(id);
    setShowRequestPanel(true);

  }


  return (
    <div className="bg-[#FFFFFF] min-h-screen text-black font-[Inter] flex-row">

      <header>
        {/* navbar */}
        <nav className='border-b border-gray-200 flex justify-between items-center w-full h-12 px-3'>
          <div className='flex items-center gap-3'>
            <div className='px-3 py-1 hover:bg-[#EDEDED] rounded'>
              <a href='#' className='font-[Inter] gap-10 text-black tracking-normal text-sm hover:text-gray-800'>Home</a>
            </div>
            <div className='px-3 py-1 hover:bg-[#EDEDED] rounded'>
              <WorkspaceSelector
                activeWorkspace={activeWorkspace}
                setActiveWorkspace={setActiveWorkspace}
                workspaces={workspaces}
              />
            </div>
            <div className='px-3 py-1 hover:bg-[#EDEDED] rounded'>
              <a href='#' className='font-[Inter] gap-10 text-black tracking-normal text-sm hover:text-gray-800'>API Network</a>
            </div>
          </div>
          {/* searchbar */}
          <div className="searchBar border border-solid border-gray-200 hover:border-gray-500 px-2 py-1.5 text-[#6B6B7E] text-sm w-64">
            <input className='w-full' type="text" placeholder=' 🔍 Search Postman                 ctrl  K' />
          </div>
          {/* nav-right */}
          <div className="nav-right flex gap-5 items-center justify-between">
            <div><FontAwesomeIcon icon={faEnvelope} /></div>
            <Button color={'blue'} text={'Invite'} size={'ssm'} />
            <button><FontAwesomeIcon icon={faGear} /></button>
            <button> <FontAwesomeIcon icon={faBell} /> </button>
            <div><div><FontAwesomeIcon icon={faEnvelope} /></div></div>
            <div>
              <Button text={'Logout'} color={'orange'} size={'sm'} onClick={handleLogout} />
            </div>
          </div>
        </nav>
      </header>
      <main className='h-[90vh] flex '>
        {/* left-menu-bar */}
        <aside className='w-[25vw] h-ful bg-[#F9F9F9] border border-gray-300'>
          <Sidebar activeWorkspace={activeWorkspace} workspaces={workspaces} onAddRequest= {onAddRequest}/>
        </aside>

        {/* right-content */}

        <section className='flex-1 p-4'>
          {activeCollectionId ? (
            <Requestpanel
              collectionId={activeCollectionId}
              closePanel={() => setShowRequestPanel(false)}
            />
          ) : (
            <div className='text-gray-600 text-sm'>
              Select or Add a request to begin
            </div>
          )}
        </section>
      </main>
      <footer>

      </footer>

    </div>
  )
}

export default Dashboard