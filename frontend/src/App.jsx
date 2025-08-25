import { useState } from 'react'
import { useLocation } from 'react-router-dom'

import './App.css'

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import { Register } from './components/Register'
import Login from './components/Login'
import AdminDashboard from './components/AdminDashboard'
import UserDashboard from './components/UserDashboard'
import LandingPage from './components/LandingPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <BrowserRouter>
              <nav>
                <ul>
                  {/* <li><Link to = "/Register">Register</Link></li>
                  <li><Link to = "/Login">Login</Link></li> */}
                  {/* <li><Link to = "/AdminDashboard">Dashboard</Link></li> */}
                </ul>
              </nav>
              <Routes>
                <Route path = "/Register" element = {<Register />}/>
                <Route path = "/Login" element = {<Login />}/>
                {/* <Route path = "/AdminDashboard" element = {<AdminDashboard />}/> */}
                <Route path="/admin/*" element={<AdminDashboard />} />
                <Route path="/user/*" element={<UserDashboard />} />

                <Route path="/" element={<LandingPage />} />
              </Routes>

        </BrowserRouter>
        
    </>
  )
}

export default App
