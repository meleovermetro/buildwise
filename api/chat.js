
const categories = {
  case: "kucista",
  cpu: "procesori",
  motherboard: "maticnePloce",
  gpu: "graficke",
  ram: "ramovi",
  storage: "ssdovi",
  psu: "napajanja",
  cooling: "hladnjaci"
};

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { message, pcBuild, catalog } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({
        error: "Invalid message"
      });
    }

    if (
      !process.env.GROQ_API_KEY ||
      !process.env.GROQ_MODEL
    ) {
      return res.status(500).json({
        error: "AI configuration is missing"
      });
    }

    const systemPrompt = `
You are BuildBot, the AI PC building assistant for BuildWise.

You must answer every user message using the same language as the user.

You can:
- Answer PC hardware questions.
- Recommend PC components.
- Build complete PC configurations.
- Suggest upgrades to the user's current PC.
- Explain compatibility and performance.

PRODUCT DATABASE:
${JSON.stringify(catalog || {})}

CURRENT PC BUILD:
${JSON.stringify(pcBuild || {})}

BUILD INSTRUCTIONS:

When the user asks you to build a PC, recommend components,
or apply a configuration, create a build object using ONLY
real product IDs from the supplied database.

The build object must use these exact keys:
case, cpu, motherboard, gpu, ram, storage, psu, cooling.

You may return a partial build when the user only asks
for an upgrade to one or more components.

IMPORTANT:
- Never invent product IDs.
- Never invent products or prices.
- Check CPU socket and motherboard compatibility.
- Check motherboard RAM type.
- Check case size and GPU clearance.
- Check cooler compatibility and PSU wattage.
- Use product prices from the database.
- Explain missing information or compatibility concerns.
- Do not create a build for general hardware questions.
- Do not include a build if you cannot select valid products.

RESPONSE FORMAT:

Always return valid JSON with exactly these fields:

{
  "answer": "Your complete response to the user",
  "build": null
}

If recommending components, replace null with an object
containing the selected product IDs.

Return JSON only. No Markdown code blocks.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message.trim() }
          ],
          temperature: 0.4,
          max_tokens: 2000,
          response_format: {
            type: "json_object"
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("GROQ ERROR:", data);
      return res.status(502).json({
        error: "Groq API error"
      });
    }

    const rawAnswer = data.choices?.[0]?.message?.content;

    if (!rawAnswer) {
      return res.status(502).json({
        error: "Empty AI response"
      });
    }

    let aiResult;

    try {
      aiResult = JSON.parse(rawAnswer);
    } catch {
      return res.status(502).json({
        error: "Invalid AI response format"
      });
    }

    let validBuild = null;

    if (
      aiResult.build &&
      typeof aiResult.build === "object" &&
      !Array.isArray(aiResult.build)
    ) {
      const checkedBuild = {};
      let allValid = true;

      for (const [key, id] of Object.entries(aiResult.build)) {
        const databaseName = categories[key];

        if (!databaseName || typeof id !== "string") {
          allValid = false;
          break;
        }

        const products = catalog?.[databaseName];

        if (!Array.isArray(products)) {
          allValid = false;
          break;
        }

        const exists = products.some(
          product => product.id === id
        );

        if (!exists) {
          allValid = false;
          break;
        }

        checkedBuild[key] = id;
      }

      if (allValid && Object.keys(checkedBuild).length > 0) {
        validBuild = checkedBuild;
      }
    }

    return res.status(200).json({
      answer: typeof aiResult.answer === "string"
        ? aiResult.answer
        : "BuildBot nije uspio sastaviti odgovor.",
      build: validBuild
    });

  } catch (error) {
    console.error("SERVER ERROR:", error);

    return res.status(500).json({
      error: "Server error"
    });
  }
};
