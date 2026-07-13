import { useAuth } from "./context/AuthContext"


function App() {
  const {user}=useAuth()
   console.log(user)
  return (
    <>
 

    </>
  )

}
export default App
