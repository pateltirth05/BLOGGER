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
  return (
    <>
    
    </>
  )
}

export default Auth