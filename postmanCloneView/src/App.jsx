import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import Dashboard from './pages/Dashboard'
import LandingPage from './pages/LandingPage'
import ProtectedRoute from './components/protectedRoutes'


function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
     <Route index element = {<LandingPage/>}/>
     <Route path='/register' element = {<Register/>}/>
     <Route path='/login' element = {<Login/>}/>
     <Route path = '/dashboard' element = {
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>
      }/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
