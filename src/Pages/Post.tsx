
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import "../style/post.css"
import "../style/style.css"
import { useEffect, useState } from 'react'
import { supabase } from '../libs/supabase'
const Post = () => {
  const [posts,setPosts]=useState<any>([])
  const {id}=useParams()

  async function fetchPost()
  {
    const {data,error}=await supabase.from("posts").select("*").eq("id",id)
    if(error)
      {
        alert(error.message)
        return
      }
      setPosts(data)
    
  }
  useEffect(()=>{
    fetchPost()
  },[id])
  return ( 
    <>
   <Navbar/>
   <main class="post-shell">

  <div class="post-meta-top">
    <Link to={"/"} class="back-link" style={{display:"inline-flex",alignItems:'center',gap:'6px',fontSize:'13px',fontWeight:'600',color:'var(--gray-700)',marginBottom:'20px'}}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7.5 1.5L2 6l5.5 4.5" stroke="#55554f" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Back to Explore
    </Link>
  </div>
{posts.map((post)=>(
  <>
  <div key={post.id}>
   <h1 class="post-title">{post.title}</h1>

  <div class="post-byline-row">
    <div class="byline">
      <div class="avatar-sm">{post.title}</div>
      <div class="who">
        <strong>{post.author_name}</strong>
        <span>{new Date(post.created_at).toLocaleString()}</span>
      </div>
    </div>
    <div class="post-actions">
      {/* <button class="btn btn-outline btn-sm">♡ 34</button> */}
      <button class="btn btn-outline btn-sm">Share</button>
    </div>
  </div>

  <article class="post-body">
    <p>{post.content}</p>

    <div class="ai-disclosure">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.1 3.4L10.5 5.5l-3.4 1.1L6 10l-1.1-3.4L1.5 5.5l3.4-1.1L6 1z" fill="#9a9a95"/></svg>
      First drafted with AI, reviewed and edited by the author
    </div>
  </article>
</div>
  </>
))}
 
  

</main>
    </>

  )
}

export default Post