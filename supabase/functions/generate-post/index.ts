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
          You are an expert technical blog writer.

You are an expert blog writer.

Write a FIRST DRAFT about:

"${title}"

Requirements:
- 350-500 words.
- Short introduction.
- Exactly 3 headings.
- Short paragraphs.
- Friendly tone.
- Markdown format.
- End with a short conclusion.
- Return only the blog.
`
          }]
        }],
          generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 2000
  }
      })}
  )
  const result=await response.json()

const text = result.candidates[0].content.parts[0].text;

  return new Response(JSON.stringify({content:text,}),{ headers:{ ...corsHeaders,"Content-Type": "application/json",}})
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