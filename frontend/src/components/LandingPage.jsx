// src/components/LandingPage.jsx
import { Link } from 'react-router-dom'
import './LandingPage.css' // Optional styling

function LandingPage() {
  return (
    <div className="landing">
      <h1>Track your Project
      </h1>
      <p>Choose an option to get started:</p>
      <div className="buttons">
        <Link to="/Register" className="btn">Register</Link>
        <Link to="/Login" className="btn">Login</Link>
      </div>
    </div>
  )
}

export default LandingPage
