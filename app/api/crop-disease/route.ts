import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();
    if (!image)
      return NextResponse.json({ error: "No image provided" }, { status: 400 });

    const base64Data = image.split(",")[1];
    const mimeType = image.split(";")[0].split(":")[1];

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "meta-llama/llama-4-scout-17b-16e-instruct",
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "image_url",
                  image_url: {
                    url: `data:${mimeType};base64,${base64Data}`,
                  },
                },
                {
                  type: "text",
                  text: `You are an expert agricultural scientist. Analyze this crop image carefully.
Respond ONLY in this exact JSON format (no markdown, no extra text):
{
  "disease": "Disease name or Healthy if no disease",
  "crop": "Crop type identified",
  "severity": "Low or Medium or High or None",
  "symptoms": "Brief description of visible symptoms",
  "treatment": "Specific treatment steps recommended",
  "prevention": "Prevention measures for future"
}`,
                },
              ],
            },
          ],
          max_tokens: 1024,
        }),
      },
    );

    const data = await response.json();

    if (data.error) {
      console.error("Groq error:", data.error);
      return NextResponse.json({ error: data.error.message }, { status: 500 });
    }

    const text = data.choices[0].message.content;
    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return NextResponse.json(parsed);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 },
    );
  }
}
