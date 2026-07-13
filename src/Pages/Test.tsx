import { useEffect, useState } from "react"
import { supabase } from "../libs/supabase";
import { useAuth } from "../context/AuthContext";


function Test() {
const [posts,setPosts]=useState<any[]>([])
const [title, setTitle] = useState("");
const [content, setContent] = useState("");
const [editingId, setEditingId] = useState<string | null>(null);
const [editContent, setEditContent] = useState("");
const {user}=useAuth()
console.log(user)
  async function fetchPosts(){
    const {data,error}=await supabase.from("posts").select("*")
    // console.log(data);
    //     console.log(error);
   if(error)
   {
    console.error(error)
    return
   }
   setPosts(data)
  }
useEffect(()=>{


  fetchPosts()
 
},[])
 async function addPost(){
    const {error }=await supabase.from("posts").insert([{title,content}]);
     if (error) {
    console.error(error);
    return;
  }

  setTitle("");
  setContent("");
  fetchPosts()
    }
  async function deletePost(id:String){
    const {error}=await supabase.from("posts").delete().eq("id",id);
     if (error) {
    console.error(error);
    return;
  }

  fetchPosts();
    }
  async function updatePost() {
  const { error } = await supabase
    .from("posts")
    .update({
      content: editContent,
    })
    .eq("id", editingId);

  if (error) {
    console.error(error);
    return;
  }

  setEditingId(null);
  setEditContent("");

  fetchPosts();
}
  return (
    <>
      

  <div>
    <h2>Create Blog</h2>

<input
  type="text"
  placeholder="Enter Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

<br />
<br />

<textarea
  placeholder="Enter Content"
  value={content}
  onChange={(e) => setContent(e.target.value)}
/>

<br />
<br />

<button onClick={addPost}>
  Save Blog
</button>

<hr />
    <h1>Blog Posts</h1>

   {posts.map((post) => (
  <div key={post.id}>
    <h2>{post.title}</h2>

    {editingId === post.id ? (
      <>
        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
        />

        <br />

        <button onClick={updatePost}>
          Save
        </button>

        <button onClick={() => setEditingId(null)}>
          Cancel
        </button>
      </>
    ) : (
      <>
        <p>{post.content}</p>

        <button
          onClick={() => {
            setEditingId(post.id);
            setEditContent(post.content);
          }}
        >
          Edit
        </button>

        <button onClick={() => deletePost(post.id)}>
          Delete
        </button>
      </>
    )}
  </div>
))}
  </div>

   

      
    </>
  )

}
export default Test
