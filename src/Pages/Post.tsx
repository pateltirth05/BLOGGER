
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import "../style/post.css"
import "../style/style.css"
import ReactMarkdown from "react-markdown";
import { useEffect, useState } from 'react'
import { supabase } from '../libs/supabase'
const Post = () => {
  const [post,setPost]=useState<any | null >(null)
  const {id}=useParams()

  async function fetchPost()
  {
    const {data,error}=await supabase.from("posts").select("*").eq("id",id).single()
    if(error)
      {
        alert(error.message)
        return
      }
      setPost(data)
    
  }
  useEffect(()=>{
    fetchPost()
  },[id])
    if (!post) {
    return (
      <>
        <Navbar />
        <main className="post-shell">
          <h2>Loading...</h2>
        </main>
      </>
    );
  }
  async function sharePost() {
  if (navigator.share) {
    try {
      await navigator.share({
        title: post.title,
        text: post.content.substring(0, 100),
        url: window.location.href,
      });
    } catch (err) {
      console.log("Share cancelled");
    }
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
  }
}
const text = post?.author_name?.charAt(0).toUpperCase();
  return ( 
    <>
   <Navbar/>
   <main className="post-shell">

  <div className="post-meta-top">
    <Link to={"/"} className="back-link" style={{display:"inline-flex",alignItems:'center',gap:'6px',fontSize:'13px',fontWeight:'600',color:'var(--gray-700)',marginBottom:'20px'}}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7.5 1.5L2 6l5.5 4.5" stroke="#55554f" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Back to Explore
    </Link>
  </div>

  <>
  <div key={post.id}>
   <h1 className="post-title">{post.title}</h1>

  <div className="post-byline-row">
    <div className="byline">
      <div className="avatar-sm">{text || "*"}</div>
      <div className="who">
        <strong>{post.author_name}</strong>
        <span>{new Date(post.created_at).toLocaleString()}</span>
      </div>
    </div>
    <div className="post-actions">
      {/* <button className="btn btn-outline btn-sm">♡ 34</button> */}
      <button className="btn btn-outline btn-sm" onClick={sharePost}>Share</button>
    </div>
  </div>

  <article className="post-body">
    <ReactMarkdown>
    {post.content}

    </ReactMarkdown>

    <div className="ai-disclosure">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.1 3.4L10.5 5.5l-3.4 1.1L6 10l-1.1-3.4L1.5 5.5l3.4-1.1L6 1z" fill="#9a9a95"/></svg>
      First drafted with AI, reviewed and edited by the author
    </div>
  </article>
</div>
  </>

 
  

</main>
    </>

  )
}

export default Post