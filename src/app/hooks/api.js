export async function API(params) {
  try {
    // const { messages } = await params.JSON();
    // console.log(messages);
    
    
    
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization:
            "Bearer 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",
          "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
          "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-r1-0528-qwen3-8b:free",
          messages: [
            {
              role: "user",
              content: "هل تدعم العربية",
            },
          ],
        }),
      }
    );
    if(response.ok){
    //   console.log(response);
      return response.json()
    }
  } catch {}
}