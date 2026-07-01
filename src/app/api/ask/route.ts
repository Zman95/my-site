// This is the SERVER route for the "Ask AI" feature. It runs on the server,
// NOT in the browser — which is why it's the only safe place to use your secret
// API key. The browser calls this route; this route calls Claude.
import Anthropic from "@anthropic-ai/sdk";

// Creates the Claude client. With no arguments it automatically reads your key
// from the ANTHROPIC_API_KEY environment variable (defined in .env.local).
const anthropic = new Anthropic();

// A POST request to /api/ask runs this function.
export async function POST(request: Request) {
  try {
    // Read the visitor's question out of the request the browser sent.
    const { question } = await request.json();

    // Basic validation: make sure they actually typed something.
    if (!question || typeof question !== "string" || !question.trim()) {
      return Response.json(
        { error: "Please enter a question first." },
        { status: 400 }
      );
    }

    // Call Claude. We use the Haiku model to keep costs low, as the
    // assignment suggests.
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 1024,
      system:
        "You are a friendly, concise assistant embedded on Zubair Khan's " +
        "personal portfolio website. Zubair is an aspiring IT professional " +
        "and a senior studying Information Technology at the University of " +
        "Central Florida, interested in IT support, cybersecurity, AI, and " +
        "cloud technologies (AWS), and studying for CompTIA Security+. Answer " +
        "visitors' questions helpfully. If asked about Zubair, answer using " +
        "this context. Keep answers to a few short paragraphs at most.",
      messages: [{ role: "user", content: question }],
    });

    // Claude's reply comes back as a list of content blocks. We pull out the
    // text blocks and join them into a single string.
    const answer = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("");

    // Send the answer back to the browser.
    return Response.json({ answer });
  } catch (err) {
    // If anything fails (bad key, network issue, etc.), log it on the server
    // and send back a friendly message — never the raw error.
    console.error("Error in /api/ask:", err);
    return Response.json(
      { error: "Sorry, something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
