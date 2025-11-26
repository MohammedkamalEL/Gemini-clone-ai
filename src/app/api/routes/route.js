import { NextResponse } from "next/server";

export async function POST(request) {
  const { prompt } = await request.json();
  console.log(prompt);
  // return;
  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization:
            "Bearer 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",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "tngtech/deepseek-r1t2-chimera:free",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      }
    );
    console.log('Server',response);
    
    if (response.ok) {
      const data = await response.json();
      return NextResponse.json(data);
    }else{
      return NextResponse.json({ error: response.statusText }, { status: response.status });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message });
  }
}
