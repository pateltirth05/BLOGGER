import { Route, Router, Routes } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import Explore from "./Pages/Explore"



function App() {
  const {user}=useAuth()
   console.log(user)
  return (
    <>
     
    </>
  )

}
export default App
