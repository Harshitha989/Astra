
const API_URL = "http://127.0.0.1:8080/v1/chat/completions";

export async function getAIResponse(messages) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: [
        {
          role: "system",
          content:
            "You are ASTRA, a helpful, friendly and informative AI assistant. Give clear and useful answers.",
        },
        ...messages.map(({ role, content }) => ({ role, content })),
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    throw new Error(`AI server error: ${response.status}`);
  }

  const data = await response.json();
  const answer = data.choices?.[0]?.message?.content;

  if (!answer) {
    throw new Error("The AI returned an empty response.");
  }

  return answer;
}
