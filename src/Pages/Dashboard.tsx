import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import "../style/dashboard.css"
import "../style/style.css"
import { supabase } from '../libs/supabase'
import { useAuth } from '../context/AuthContext'
const Dashboard = () => {
  const [total,setTotal]=useState<number | null >(null)
  const [loading,setLoading]=useState(false)
  const {user}=useAuth()
  async function totalPost()
  {
    setLoading(true)
const {data,error}=await supabase.from("posts").select("id").eq("user_id", user.id)
if(error)
{
    setLoading(false);
  alert(error.message)
  return
}
setTotal(data.length)
setLoading(false)
  }

  useEffect(()=>{
      totalPost()

  },[])
  return (
    <>
    
    <Navbar/>
    
<main class="container">

  <div class="page-header">
    <div>
      <h1>Your posts</h1>
      <p>Titles in, drafts out. Review before you publish.</p>
    </div>
    <a href="editor.html" class="btn btn-primary">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="white" stroke-width="1.6" stroke-linecap="round"/></svg>
      New post
    </a>
  </div>
  <div class="stats-row">
    <div class="stat-card">
      <div class="num">{loading ? "Loading..." : total }</div>
      <div class="label">Total posts</div>
    </div>
    <div class="stat-card">
      <div class="num">4</div>
      <div class="label">Drafts awaiting review</div>
    </div>
    <div class="stat-card">
      <div class="num">8</div>
      <div class="label">Reviewed &amp; ready</div>
    </div>
  </div>
  </main>

    </>
  )
}

export default Dashboard