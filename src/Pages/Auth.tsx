import { useState } from "react"
import "../libs/supabase"
import "../style/auth.css"
import "../style/style.css"
import { supabase } from "../libs/supabase"
const Auth = () => {

    const [activeTab,setActivetab]=useState<"login" | "register ">("login")
    const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");

// Register
const [name, setName] = useState("");
const [registerEmail, setRegisterEmail] = useState("");
const [registerPassword, setRegisterPassword] = useState("");

async function signin()
{
    const {error}=await supabase.auth.signInWithPassword({email:loginEmail,password:loginPassword})
     if (error) {
    alert(error.message);
    return;
  }

  alert("Login Successful!");
}
async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  alert("Logged out");
}
async function signup(){
    const {error} =await supabase.auth.signUp({
        email:registerEmail,
        password:registerPassword,
        options:{
            data:{
                full_name:name
            }
        }
    })
    if(error)
    {
        alert(error.message)
        return
    }
    alert("Sign Up successfully !")
}
  return (
    <>
    
    </>
  )
}

export default Auth