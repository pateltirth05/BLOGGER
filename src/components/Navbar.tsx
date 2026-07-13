import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "../style/reader.css"
import "../style/style.css"
import { supabase } from "../libs/supabase"
const Navbar = () => {
    const {user}=useAuth()
    const navigate=useNavigate()
    async function logout()
    {
        const {error}=await supabase.auth.signOut()
        if(error)
        {
            alert(error.message)
            return
        }
        alert("Logout Success !")
        navigate("/")
    }
  return (
    <>
    <header className="topbar">
  <div className="brand">
    <svg className="mark" viewBox="0 0 26 26" fill="none">
      <path d="M4 21 Q4 5 20 5" stroke="#111" strokeWidth="1.6"
strokeLinecap="round"/>
      <circle cx="20" cy="5" r="2" fill="#111"/>
    </svg>
    BLOGGER
  </div>
  <nav className="topnav">
  <Link to="/">Explore</Link>
 {user && (
    <>
     
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/editor">Write</Link>
    </>
  )}
  </nav>
  <div className="topbar-right">
    {/* <!-- Guest state: swap this for the avatar (see dashboard.html) once a session exists --> */}
    {user ? <button onClick={logout} className="btn btn-outline btn-sm">Logout</button> : <Link to="/auth" className="btn btn-outline btn-sm">Sign in</Link>}
  </div>
</header>
    </>
  )
}

export default Navbar