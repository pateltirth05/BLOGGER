import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import "../style/dashboard.css"
import "../style/style.css"
import { supabase } from '../libs/supabase'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
const Dashboard = () => {
  // const [total,setTotal]=useState<number | null >(null)
  const [posts, setPosts] = useState<any[]>([]);
  const [drafts, setDrafts] = useState<any[]>([]);
const [published, setPublished] = useState<any[]>([]);
  const [loading,setLoading]=useState(false)
  const {user}=useAuth()
  
  async function fetchData()
  {
    setLoading(true)
const {data,error}=await supabase.from("posts").select("*").eq("user_id", user.id).order("created_at",{ascending:false})
if(error)
{
    setLoading(false);
  alert(error.message)
  return
}
// setTotal(data.length)
setPosts(data);
setDrafts(data.filter(post=>post.status=="draft"))
setPublished(data.filter(post=>post.status=="published"))
setLoading(false)

console.log(data);
  }

  useEffect(()=>{
      fetchData()

  },[])
  async function deletePost(id:number)
  {
    const {error}=await supabase.from("posts").delete().eq("id",id)
    alert("Post Deleted")
     if (error) {
    alert(error.message);
    return;
  }
fetchData()
  }
  return (
    <>
    
    <Navbar/>
    
<main className="container">

  <div className="page-header">
    <div>
      <p>Here is your Email :- {user.email}</p>
      <h1>Your posts </h1>
      <p>Titles in, drafts out. Review before you publish.</p>
    </div>
    <Link to={"/editor"} className="btn btn-primary">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="white" stroke-width="1.6" stroke-linecap="round"/></svg>
      New post
    </Link>
  </div>
  <div className="stats-row">
    <div className="stat-card">
      <div className="num">{loading ? "Loading..." : posts.length }</div>
      <div className="label">Total posts</div>
    </div>
    <div className="stat-card">
      <div className="num">{loading ? "Loading..." : drafts.length}</div>
      <div className="label">Drafts awaiting review</div>
    </div>
    <div className="stat-card">
      <div className="num">{loading ? "Loading..." : published.length}</div>
      <div className="label">Reviewed &amp; ready</div>
    </div>
  </div>
   {/* <!-- Post grid: populated from Supabase `posts` table where user_id = current user --> */}
  <div className="post-grid" id="postGrid">

   
    { posts ? <> <Link to={"/editor"} className="post-card new">
      <div className="plus">+</div>
      <div>Start a new post</div>
    </Link>
     {drafts.map((draft)=>(
 <div className="post-card">
      <div className="top-row">
        <h3>{draft.title}</h3>
        <span className="badge draft">{draft.status}</span>
      </div>
      <p className="excerpt">{draft.content}</p>
      <div className="meta-row">
        <span>{new Date(draft.created_at).toLocaleDateString()}</span>
        <button onClick={()=>deletePost(draft.id)} className="btn btn-primary btn-sm">Delete</button>
        <Link to={`/editor/${draft.id}`}>Edit →</Link>
      </div>
    </div>
 ))}
    {published.map((publish)=>(
       <div className="post-card">
      <div className="top-row">
        <h3>{publish.title}</h3>
        <span className="badge reviewed">{publish.status}</span>
      </div>
      <p className="excerpt">{publish.content}</p>
      <div className="meta-row">
        <span>{new Date(publish.created_at).toLocaleDateString()}</span>
         <button onClick={()=>deletePost(publish.id)} className='btn btn-primary btn-sm'>Delete</button>
       <Link to={`/editor/${publish.id}`}>Edit →</Link>
      </div>
    </div>
    ))}
 </> : <> 
    <div  id="emptyState">
    <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 130 C40 60, 100 40, 110 40 C120 40, 180 60, 180 130"
            stroke="#111" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M110 40 L110 130" stroke="#111" stroke-width="1.4"/>
      <path d="M55 70 C75 62, 95 62, 105 68" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M55 90 C75 82, 95 82, 105 88" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M115 68 C130 62, 150 62, 165 70" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M115 88 C130 82, 150 82, 165 90" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <circle cx="110" cy="34" r="2.4" fill="#111"/>
    </svg>
    <h2>No posts yet</h2>
    <p>Give your first idea a title. BlogForge writes the draft — you make it sound like you.</p>
    <a href="editor.html" className="btn btn-primary">Write your first post</a>
  </div>

   </>}

 
   

  
 

    

  </div>

  {/* <!-- Empty state: shown instead of #postGrid content when the user has zero posts.
       Toggle by adding className="empty-state" display + hiding postGrid in app.js --> */}
  <div className="empty-state" id="emptyState">
    <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 130 C40 60, 100 40, 110 40 C120 40, 180 60, 180 130"
            stroke="#111" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M110 40 L110 130" stroke="#111" stroke-width="1.4"/>
      <path d="M55 70 C75 62, 95 62, 105 68" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M55 90 C75 82, 95 82, 105 88" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M115 68 C130 62, 150 62, 165 70" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <path d="M115 88 C130 82, 150 82, 165 90" stroke="#111" stroke-width="1.2" opacity="0.5"/>
      <circle cx="110" cy="34" r="2.4" fill="#111"/>
    </svg>
    <h2>No posts yet</h2>
    <p>Give your first idea a title. BlogForge writes the draft — you make it sound like you.</p>
    <a href="editor.html" className="btn btn-primary">Write your first post</a>
  </div>
  </main>

    </>
  )
}

export default Dashboard