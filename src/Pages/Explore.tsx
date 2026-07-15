import {  Link } from "react-router-dom"
import HeroPost from "../components/HeroPost"
import Navbar from "../components/Navbar"
import "../style/reader.css"
import "../style/style.css"
import { supabase } from "../libs/supabase"
import { useEffect, useState } from "react"
const Explore = () => {
  const [posts,setPosts]=useState<any[]>([])
  const [loading, setLoading] = useState(false);
  async function fetchPosts()
  {
     setLoading(true);

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    alert(error.message);
    setLoading(false);
    return;
  }

  setPosts(data);
  setLoading(false);
  }
  const otherPosts = posts.slice(1);
  useEffect(()=>{
    fetchPosts()
  },[])
  
  return (
    <>
    <Navbar/>
    <div className="container">
<HeroPost/>
{loading ? "Loading...": 
    <div className="article-grid">
{otherPosts.map((post)=>(
  <>
  <Link to={`/post/${post.id}`} className="article-card">
      <div className="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="18" stroke="#111" stroke-width="1.2"/><path d="M30 12v6M30 42v6M12 30h6M42 30h6" stroke="#111" stroke-width="1.2"/></svg>
      </div>
      <h3></h3>
      <p className="excerpt">{post.content}</p>
      <div className="byline">
        <div className="avatar-sm">{post?.author_name?.charAt(0).toUpperCase() || "*"}</div>
        <div className="who"><strong>{post.author_name}</strong><span>{new Date(post.created_at).toLocaleDateString()}</span></div>
      </div>
     
    </Link>
  </>
))}
    

  </div>}
    </div>
    </>
  )
}

export default Explore