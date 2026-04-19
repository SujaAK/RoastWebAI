const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
 
const HF_API_KEY = process.env.HF_API_KEY;
const HF_MODEL = 'meta-llama/llama-3.1-8b-instruct';
 
const roastWebsite = async (req, res) => {
  const { url } = req.body;
 
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }
 
  const prompt = `You are a seasoned web design and SEO expert. Analyze the website at "${url}" and respond ONLY with this exact JSON structure (no extra text, no markdown, no backticks):
 
{
  "siteOverview": "2-3 sentence summary of what the site is about.",
  "categories": {
    "uiux": {
      "feedback": "Detailed critique of design, layout, and user experience.",
      "improvement": "Practical advice to enhance UI/UX.",
      "score": 3
    },
    "seo": {
      "feedback": "Review of SEO: metadata, accessibility, alt text, site structure.",
      "improvement": "Tips to improve SEO.",
      "score": 3
    },
    "clarity": {
      "feedback": "Evaluation of how clear the site's message and purpose are.",
      "improvement": "Recommendations for clearer messaging.",
      "score": 3
    },
    "performance": {
      "feedback": "Assessment of loading times and performance.",
      "improvement": "Strategies to optimize speed.",
      "score": 3
    },
    "mobile": {
      "feedback": "Critique of mobile experience and responsiveness.",
      "improvement": "Advice to improve mobile usability.",
      "score": 3
    }
  },
  "suggestions": [
    "Suggestion 1",
    "Suggestion 2",
    "Suggestion 3",
    "Suggestion 4"
  ],
  "overallScore": 3.0,
  "finalComment": "A witty, encouraging one-liner summing up the overall impression."
}
 
Return ONLY the JSON object. No extra text before or after.`;
 
  try {
    console.log(`Calling HuggingFace API with model: ${HF_MODEL}`);
 
    const response = await fetch(`https://router.huggingface.co/novita/v3/openai/chat/completions`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: HF_MODEL,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 1200,
          temperature: 0.6,
        }),
      }
    );
 
    if (!response.ok) {
      const errText = await response.text();
      console.error('HuggingFace API Error:', response.status, errText);
      throw new Error(`HuggingFace API returned ${response.status}`);
    }
 
    const data = await response.json();
    console.log('HF Response:', JSON.stringify(data, null, 2));
 
    const rawText = data?.choices?.[0]?.message?.content;
 
    if (!rawText) {
      console.error('Unexpected HF response shape:', JSON.stringify(data));
      throw new Error('No generated text in HuggingFace response.');
    }
 
    console.log('HF Raw Text:\n', rawText);
 
    // Extract JSON from response
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error('No valid JSON found in AI response.');
    }
 
    let parsedRoast;
    try {
      parsedRoast = JSON.parse(match[0]);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError.message);
      return res.status(500).json({ error: 'Failed to parse JSON from AI response.' });
    }
 
    res.status(200).json({ parsedRoast });
 
  } catch (error) {
    console.error('RoastWebsite Error:', error.message);
    res.status(500).json({ error: 'Failed to generate roast. Please try again.' });
  }
};
 
module.exports = { roastWebsite };