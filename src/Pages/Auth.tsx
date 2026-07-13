import { useState } from "react"
import "../libs/supabase"
import "../style/auth.css"
import "../style/style.css"
import { supabase } from "../libs/supabase"
import AuthLeftbar from "../components/AuthLeftbar"
import { useNavigate } from "react-router-dom"
const Auth = () => {

    const [activeTab,setActivetab]=useState<"login" | "register">("login")
    const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");
const navigate=useNavigate()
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
  navigate("/")
}
// async function logout() {
//   const { error } = await supabase.auth.signOut();

//   if (error) {
//     alert(error.message);
//     return;
//   }

//   alert("Logged out");
// }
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
    alert("Account Cretated !")
    setActivetab("login")
}
  return (
    <>
    
    <div className="auth-shell">
<AuthLeftbar/>

  <section className="auth-form-side">
    <div className="auth-box">

      <div className="tabs">
        <button className={`tab ${activeTab === "login" ? "active" : ""}`} data-tab="login" onClick={()=>setActivetab("login")}>Sign in</button>
        <button className={`tab ${activeTab === "register" ? "active" : ""}`} data-tab="register" onClick={()=>setActivetab("register")}>Create account</button>
      </div>

      {/* <!-- LOGIN --> */}
      <div className={`auth-panel ${
  activeTab === "login" ? "active" : ""
}`} id="panel-login">
        <h1>Welcome back</h1>
        <p className="sub">Sign in to keep writing where you left off.</p>

        <form   onSubmit={(e) => {
    e.preventDefault();
    signin();
  }}>
          <div className="field">
            <label className="login-email">Email</label>
            <input type="email" id="login-email" placeholder="you@example.com"  value={loginEmail}
  onChange={(e) => setLoginEmail(e.target.value)} required/>
          </div>
          <div className="field">
            <label className="login-password">Password</label>
            <input type="password" id="login-password" placeholder="••••••••"  value={loginPassword}
  onChange={(e) => setLoginPassword(e.target.value)} required/>
          </div>
          <button type="submit" className="btn btn-primary btn-full">Sign in</button>
        </form>

        {/* <div className="divider">or continue with</div>
        <button className="oauth-btn">
          <svg width="16" height="16" viewBox="0 0 16 16"><path fill="#111" d="M8 0a8 8 0 100 16A8 8 0 008 0zm4.1 6.4H8.2v1.6h2.2c-.2 1.1-1.2 1.9-2.4 1.9-1.5 0-2.7-1.2-2.7-2.7S6.5 4.5 8 4.5c.7 0 1.3.3 1.8.7l1.2-1.2C10.2 3.2 9.1 2.7 8 2.7c-2.4 0-4.4 2-4.4 4.4S5.6 11.5 8 11.5c2.3 0 4.1-1.6 4.1-4.1 0-.3 0-.7-.1-1z"/></svg>
          Continue with Google
        </button> */}

        <p className="auth-footnote">New here? <a href="#" onClick={()=>setActivetab("register")}>Create an account</a></p>
      </div>

      {/* <!-- REGISTER --> */}
      <div className={`auth-panel ${
  activeTab === "register" ? "active" : ""
}`} id="panel-register">
        <h1>Create your account</h1>
        <p className="sub">Free to start. No card required.</p>

        <form   onSubmit={(e) => {
    e.preventDefault();
    signup();
  }}>
          <div className="field">
            <label className="reg-name">Name</label>
            <input type="text" id="reg-name"  value={name}
  onChange={(e) => setName(e.target.value)} placeholder="Tirth Patel" required/>
          </div>
          <div className="field">
            <label className="reg-email">Email</label>
            <input type="email" id="reg-email"  value={registerEmail}
  onChange={(e) => setRegisterEmail(e.target.value)} placeholder="you@example.com" required/>
          </div>
          <div className="field">
            <label className="reg-password">Password</label>
            <input type="password" id="reg-password"  value={registerPassword}
  onChange={(e) => setRegisterPassword(e.target.value)} placeholder="At least 8 characters" required/>
          </div>
          <button type="submit" className="btn btn-primary btn-full">Create account</button>
        </form>

        {/* <div className="divider">or continue with</div>
        <button className="oauth-btn">
          <svg width="16" height="16" viewBox="0 0 16 16"><path fill="#111" d="M8 0a8 8 0 100 16A8 8 0 008 0zm4.1 6.4H8.2v1.6h2.2c-.2 1.1-1.2 1.9-2.4 1.9-1.5 0-2.7-1.2-2.7-2.7S6.5 4.5 8 4.5c.7 0 1.3.3 1.8.7l1.2-1.2C10.2 3.2 9.1 2.7 8 2.7c-2.4 0-4.4 2-4.4 4.4S5.6 11.5 8 11.5c2.3 0 4.1-1.6 4.1-4.1 0-.3 0-.7-.1-1z"/></svg>
          Continue with Google
        </button> */}

        <p className="auth-footnote">Already have an account? <a href="#" onClick={()=>setActivetab("login")}>Sign in</a></p>
      </div>

    </div>
  </section>
            </div>
    </>
  )
}

export default Auth