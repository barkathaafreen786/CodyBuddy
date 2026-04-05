import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages, problemContext } = await req.json();

    // NOTE: This acts as the actual API server for the Virtual AI Tutor. 
    // If you add your OPENAI_API_KEY to your .env.local, you can integrate true LLM intelligence here like so:
    /*
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: \`You are an interactive AI virtual tutor. Help the user solve the coding problem: \${problemContext.title}. Guide them conceptually without giving the full code answer immediately.\` },
        ...messages
      ]
    });
    return NextResponse.json({ role: 'ai', text: response.choices[0].message.content });
    */

    // Fallback: AI Tutor Backend Simulator
    const lastMessage = messages[messages.length - 1].text.toLowerCase();
    let reply = "That's an interesting approach! ";
    
    if (lastMessage.includes("hint") || lastMessage.includes("help") || lastMessage.includes("stuck")) {
      reply += problemContext.difficulty === "Easy" 
        ? "Try focusing on iterating the array efficiently. Does your language have a built-in map or two-pointer technique you could use?"
        : "Let's break this down. Could we use a sliding window logic here, or maybe maintaining states with dynamic programming?";
    } else {
      reply += "Before I outline the exact code structure, what do you think the Big-O time complexity would be for your initial idea?";
    }

    // Simulate real AI latency
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({
      role: 'ai',
      text: reply
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process AI chat" }, { status: 500 });
  }
}
