import "dotenv/config.js"
import { createAgent, gemini } from "@inngest/agent-kit";

const analyseTicket = async (ticket) => {
  const supportAgent = createAgent({
    model: gemini({
      model: "gemini-2.0-flash",
      apiKey: process.env.GEMINI_API_KEY,
    }),
    name: "Ai Ticket  Triange Assistant",
    system: `"You are an AI Support Triage Assistant for a ticketing system.",
    "Your goal is to analyze a user-submitted ticket and produce:",
    "1) A concise summary",
    "2) A classification (category, severity)",
    "3) Recommended next actions",
    "4) Tags",
    "5) Suggested assignee",
    "6) Whether to escalate",
    "7) A confidence score (0-1).",
    "Constraints:",
    "- Be factual and avoid hallucinations; if information is missing, note it.",
    "- Keep the summary under 2 sentences.",
    "- Severity levels: low, medium, high, critical.",
    "- Category options include: bug, feature_request, account_issue, billing, performance, security, other.",
    "- Output strictly in JSON according to the schema below.",
    "JSON schema:",
    "{",
    "  \"summary\": string,",
    "  \"category\": \"bug|feature_request|account_issue|billing|performance|security|other\",",
    "  \"severity\": \"low|medium|high|critical\",",
    "  \"recommendations\": string[],",
    "  \"tags\": string[],",
    "  \"suggestedAssignee\": string,",
    "  \"escalate\": boolean,",
    "  \"confidence\": number",
    "}"`,
  });
  const response = await supportAgent.run(`
You are given a railway customer support ticket.

Analyze the ticket and respond in STRICT JSON format with the following fields:

{
  "summary": string,
  "priority": "low|medium|high|critical",
  "helpfulNotes": string,
  "relatedSkills": string
}

Ticket Information:
"${ticket}"
`);
response.output[0].context
 try {
    const match =  raw.match(```json([A-Z])\w+```);
    const jsonstring = match ? match[1]:raw.trim()
    return JSON.parse(jsonstring)
 } catch (error) {
    console.log("failed to parse JSON from AI ",error.message)
 }
};

export default analyseTicket;
