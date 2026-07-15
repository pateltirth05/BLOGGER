// import React from 'react'
import "../style/editor.css"
import "../style/style.css"

import Navbar from '../components/Navbar'
import { Link, useParams } from "react-router-dom"
import { supabase } from "../libs/supabase"
import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
const Editor = () => {
  const [title,setTitle]=useState("")
  const [content,setContent]=useState("")
const [loading, setLoading] = useState(false);
// const [postId, setPostId] = useState<number | null>(null);
// const[editData,seteditData]=useState<string | object>("")
const {user}=useAuth()
const {id}=useParams()
  async function generateBlog(){
    setLoading(true);
    //  console.log("Generate clicked");
    const {data,error}=await supabase.functions.invoke("generate-post",{
      body:{
        title,
      }
    })
    console.log(data)
    console.log(error)
      if (error) {
  console.error(error);
  setLoading(false);
  return;
}
// console.log(data);
// console.log(data.candidates);
// console.log(data.candidates[0]);
// console.log(data.candidates[0].content);
// console.log(data.candidates[0].content.parts);
// setContent(data.content)
// console.log(data.content);
// console.log(data.content.length);
// console.log(data.content.slice(-100));
 setContent(data.content);

setLoading(false);
  }
async function saveDraft(){
 if(id)
 {
 const { error } = await supabase
      .from("posts")
      .update({
        title,
        content,
        status: "draft",
 author_name: user?.user_metadata?.full_name,
      })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Draft Updated!");
 }
 else{
   const {error}=await supabase.from("posts").insert([{title,content,status:"draft",user_id: user?.id, author_name: user?.user_metadata?.full_name,}]).select().single()
  // setPostId(data.id);
  if(error){
    alert(error.message)
    return
  }
  
  alert("Draft Saved");
 }
}
async function publishPost() {

  if (id) {
    // Publish existing post

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        content,
        status: "published",
         author_name: user?.user_metadata?.full_name,
      })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Post Published!");
  } else {
    // Create and publish new post

    const { error } = await supabase
      .from("posts")
      .insert([
        {
          title,
          content,
          status: "published",
          user_id: user?.id,
            author_name: user.user_metadata.full_name,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Post Published!");
  }
}
async function fetchData()
{
    const {data,error}=await supabase.from("posts").select("*").eq("id",id).single()
    if(error){
      console.log(error.message)
      return
    }
    setTitle(data.title)
    setContent(data.content);
}
useEffect(()=>{
  if(!id)
  {
    return
  }
  fetchData()
},[id])
// console.log(user);
// console.log(user?.user_metadata);
// console.log(user?.user_metadata?.full_name);
  return (
    <>
    <Navbar/>
    <main className="editor-shell">

  <div className="editor-status">
    <Link to={"/dashboard"} className="back-link">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7.5 1.5L2 6l5.5 4.5" stroke="#55554f" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Back to dashboard
    </Link>
    <div className="editor-actions">
      <button className="btn btn-outline btn-sm" id="saveDraftBtn" onClick={saveDraft}>Save draft</button>
      <button className="btn btn-primary btn-sm" id="publishBtn" onClick={publishPost}>Publish</button>
    </div>
  </div>

  <textarea className="title-input" id="titleInput" placeholder="Give your post a title…" rows={1}  value={title}
  onChange={(e) => setTitle(e.target.value)}></textarea>
  <div className="title-hint">This is the only input BlogForge needs to write a first draft.</div>

  <div className="generate-block">
    <div className="gen-copy">
      <strong>Ready when you are</strong>
      <span>Generates a full draft — intro, sections, conclusion — for you to edit below.</span>
    </div>
    <button className="btn btn-primary btn-generate" id="generateBtn" disabled={loading} onClick={generateBlog}>
      <span className="spinner"></span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="gen-icon"><path d="M7 1l1.2 3.8L12 6l-3.8 1.2L7 11l-1.2-3.8L2 6l3.8-1.2L7 1z" fill="white"/></svg>
      <span className="gen-label">{loading ? "Generating..." : "Generate Draft"}</span>
    </button>
  </div>

  <div className="review-note" id="reviewNote">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{flexShrink:'0',marginTop:'1px'}}><circle cx="8" cy="8" r="7" stroke="#111" stroke-width="1.3"/><path d="M8 5v3.5M8 11h.01" stroke="#111" stroke-width="1.3" stroke-linecap="round"/></svg>
    <div><strong>This is a first draft.</strong> Read it over, fix anything that doesn't sound like you, then save or publish.</div>
  </div>

  <div className="content-divider"></div>

  <textarea className="content-area" id="contentArea" placeholder="Your generated draft will appear here, ready to edit…" value={content} onChange={(e)=>setContent(e.target.value)}></textarea>

  {/* <div className="editor-footer">
    <span className="word-count" id="wordCount">0 words</span>
    <span className="word-count" id="statusText">Not saved yet</span>
  </div> */}

</main>
    </>
  )
}

export default Editor