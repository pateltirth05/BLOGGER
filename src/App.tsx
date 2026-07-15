import { Route, Routes } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import Explore from "./Pages/Explore"
import Dashboard from "./Pages/Dashboard"
import Editor from "./Pages/Editor"
import Auth from "./Pages/Auth"
import Post from "./Pages/Post"
import ProtectedRoute from "./components/ProtectedRoute"


function App() {
  const {user}=useAuth()
   console.log(user)
  return (
    <>
    <Routes>

      <Route path="/" element={<Explore/>}/>
      <Route path="/dashboard" element={   <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>}/>
      <Route path="/editor" element={   <ProtectedRoute>
      <Editor/>
    </ProtectedRoute>}/>
    <Route path="/editor/:id" element={   <ProtectedRoute>
      <Editor/>
    </ProtectedRoute>}/>
      <Route path="/auth" element={<Auth/>}/>
      <Route path="/post/:id" element={<Post/>}/>
     </Routes>
     
    </>
  )

}
export default App
