import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};
Deno.serve(async (req)=>{
  if (req.method === "OPTIONS") {
  return new Response("ok", {
    headers: corsHeaders,
  });
}
  try{
  const {title}=await req.json()
  const apiKey=Deno.env.get("GEMINI_API_KEY")
  const response=await fetch(
     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
     {method:"POST",
      headers:{"Content-Type":"application/json", },
      body:JSON.stringify({
        contents:[{
          parts:[{
          text: `
You are a professional blog writer.

Write a blog using this title:

"${title}"

Requirements:

- 350-450 words
- Friendly tone
- Beginner friendly
- 3 headings
- Small paragraphs
- No emojis
- No unnecessary repetition
- Use Markdown
- Return only the blog
`,
          }]
        }],
          generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 600
  }
      })}
  )
  const result=await response.json()

console.log(result);
  return new Response(JSON.stringify(result),{ headers:{ ...corsHeaders,"Content-Type": "application/json",}})
}catch(err:any){
  return new Response(
      JSON.stringify({
        error: err.message,
      }),
      {
        status: 500,
         headers: corsHeaders,
      }
    );
}
})