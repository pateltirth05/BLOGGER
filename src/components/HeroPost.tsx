import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../style/reader.css"
import "../style/style.css"
import { supabase } from "../libs/supabase";
import { data, Link } from "react-router-dom";
const HeroPost = () => {
   const { user } = useAuth();
   const [heroPost, setHeroPost] = useState<any>(null);
async function fetchHeroPost() {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    // .limit(1)
    // .single();

  if (error) {
    console.error(error);
    return;
  }
if (data && data.length > 0) {
  setHeroPost(data[0]);
  // setPosts(data.slice(1));
}
}
useEffect(()=>{
fetchHeroPost()
},[])
const text = heroPost?.author_name?.charAt(0).toUpperCase();

  return (
    <>
    {user ? <div className="feed-header">
    <h1>Hello , {user.user_metadata?.email || "Writer !"}</h1>
    <p>Discover amazing stories written with AI.</p>
  </div> :<div> <h1>Explore</h1><p> Posts published by people writing with BLOGGER. </p></div>}
      

  <div className="filter-row">
    <button className="filter-chip ">All</button>
    <button className="filter-chip">Engineering</button>
    <button className="filter-chip">Career</button>
    <button className="filter-chip">Writing</button>
    <button className="filter-chip">Product</button>
  </div>

  {/* <!-- Featured post: the single bold element on this page --> */}
  <div className="featured">
    <div>
        {heroPost && <>
         <Link to={`/post/${heroPost.id}`} >
      <span className="eyebrow">Editor's pick</span>
      <h2>{heroPost.title}</h2>
      <p className="excerpt">{heroPost.content.substring(0,150)}..</p>
      <div className="byline">
        <div className="avatar-sm">{text || "*"}</div>
        <div className="who">
          <strong>{heroPost.author_name}</strong>
          <span>{new Date(heroPost.created_at).toLocaleDateString()}</span>
        </div>
      </div>
      </Link>
      </>
}
    </div>
        
    <div className="featured-illustration">
      <svg viewBox="0 0 200 150" fill="none">
        <path d="M20 120 C20 60, 70 40, 100 40 C130 40, 180 60, 180 120"
              stroke="white" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M100 40 L100 120" stroke="white" stroke-width="1.3"/>
        <path d="M35 75 C55 68, 80 68, 95 74" stroke="white" stroke-width="1" opacity="0.5"/>
        <path d="M35 92 C55 85, 80 85, 95 91" stroke="white" stroke-width="1" opacity="0.5"/>
        <path d="M105 74 C120 68, 145 68, 165 76" stroke="white" stroke-width="1" opacity="0.5"/>
        <path d="M105 92 C120 85, 145 85, 165 93" stroke="white" stroke-width="1" opacity="0.5"/>
      </svg>
    </div>
  </div>

</>
  )
}

export default HeroPost