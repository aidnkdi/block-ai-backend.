export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    const API_KEY = process.env.AI_GATEWAY_API_KEY;

    if (!API_KEY) {
        return res.status(500).json({
            error: "AI Gateway key is missing."
        });
    }

    try {
        const { model, messages, max_tokens } = req.body;

        if (!model || !Array.isArray(messages)) {
            return res.status(400).json({
                error: "Invalid request."
            });
        }

        const response = await fetch(
            "https://ai-gateway.vercel.sh/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${API_KEY}`
                },

                body: JSON.stringify({
                    model,
                    messages,
                    max_tokens: max_tokens || 1800
                })
            }
        );

        const data = await response.json();

        return res.status(response.status).json(data);

    } catch (error) {
        return res.status(500).json({
            error: "Backend request failed.",
            details: error.message
        });
    }
}
