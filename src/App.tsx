import { Route, Router, Routes } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import Explore from "./Pages/Explore"
import Dashboard from "./Pages/Dashboard"
import Editor from "./Pages/Editor"
import Auth from "./Pages/Auth"
import Post from "./Pages/Post"



function App() {
  const {user}=useAuth()
   console.log(user)
  return (
    <>
    <Routes>

      <Route path="/" element={<Explore/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/editor" element={<Editor/>}/>
      <Route path="/auth" element={<Auth/>}/>
      <Route path="/post/:id" element={<Post/>}/>
     </Routes>
     
    </>
  )

}
export default App
