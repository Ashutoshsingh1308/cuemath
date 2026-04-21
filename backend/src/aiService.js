const ROUTER_BASE_URL = process.env.ROUTER_BASE_URL || "https://openrouter.ai/api/v1";
const ROUTER_API_KEY = process.env.ROUTER_API_KEY || "";
const ROUTER_TEXT_MODEL = process.env.ROUTER_TEXT_MODEL || "openai/gpt-4.1-mini";
const ROUTER_IMAGE_MODEL = process.env.ROUTER_IMAGE_MODEL || "openai/gpt-image-1";
const ROUTER_CONTENT_MAX_TOKENS = Number(process.env.ROUTER_CONTENT_MAX_TOKENS || 900);
const ROUTER_SLIDE_MAX_TOKENS = Number(process.env.ROUTER_SLIDE_MAX_TOKENS || 280);
const hasRouterKey = Boolean(ROUTER_API_KEY);

async function routerRequest(path, body) {
  const response = await fetch(`${ROUTER_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.ROUTER_SITE_URL || "http://localhost:5173",
      "X-Title": process.env.ROUTER_APP_NAME || "Social Media Studio",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    const message = errorPayload?.error?.message || `Router API error: ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}

function safeJsonParse(content) {
  try {
    return JSON.parse(content);
  } catch {
    return null;
  }
}

function buildFallbackSlides(topic, count = 7) {
  const base = topic || "how children retain learning better";
  return [
    {
      heading: "Why kids forget fast",
      subtext: "If revision is random, memory drops sharply in days.",
      visualIdea: "Minimal memory curve graph with soft pastel colors",
      prompt: `educational illustration of forgetting curve for kids learning, ${base}, clean minimal style`,
    },
    {
      heading: "The forgetting curve is real",
      subtext: "Brains prune unused memory to stay efficient.",
      visualIdea: "Simple brain icon with fading note cards",
      prompt: "friendly educational vector showing memory fading over time",
    },
    {
      heading: "One-time learning is not enough",
      subtext: "Without spaced review, confidence drops before tests.",
      visualIdea: "Calendar with one big cross and low confidence meter",
      prompt: "minimal calendar and confidence meter illustration in classroom style",
    },
    {
      heading: "Spaced repetition helps",
      subtext: "Small reviews at intervals lock concepts long term.",
      visualIdea: "Timeline with checkpoints and rising memory line",
      prompt: "pastel educational timeline with spaced repetition checkpoints",
    },
    {
      heading: "Use active recall",
      subtext: "Ask short questions before re-reading notes.",
      visualIdea: "Parent and child doing flashcards at table",
      prompt: "warm parent child flashcard practice illustration",
    },
    {
      heading: "Keep sessions short",
      subtext: "10-minute review blocks reduce stress and improve retention.",
      visualIdea: "Timer, notebook, and smiley child",
      prompt: "clean educational illustration with timer notebook and happy student",
    },
    {
      heading: "Try this tonight",
      subtext: "Create a 3-day revision loop for one chapter.",
      visualIdea: "CTA card with checklist and bright accents",
      prompt: "bold motivational checklist illustration for parents and kids",
      cta: "Save this post and start your 3-day loop today.",
    },
  ].slice(0, count);
}

async function generateCarouselContent(idea, template = "education") {
  if (!hasRouterKey) {
    return {
      title: "Learning That Sticks: A Parent-Friendly Guide",
      hook: "Most kids are not lazy, they are just forgetting naturally.",
      body: "Use spacing and active recall to turn study time into long-term memory.",
      cta: "Follow for more practical learning habits.",
      slides: buildFallbackSlides(idea),
      meta: { provider: "fallback" },
    };
  }

  const prompt = `Generate a social media carousel for parents.
Topic: ${idea}
Template style: ${template}

Output JSON only in this shape:
{
  "title": "string",
  "hook": "string",
  "body": "string",
  "cta": "string",
  "slides": [
    {
      "heading": "string",
      "subtext": "string",
      "visualIdea": "string",
      "prompt": "string",
      "cta": "optional string"
    }
  ]
}

Rules:
- 5 to 8 slides
- Slide 1 = short emotional hook
- Middle slides = explanation in simple educational language
- Final slide = clear encouraging CTA
- Keep each heading under 9 words
- Keep each subtext under 24 words
- Brand voice: friendly, educational, practical.`;

  const response = await routerRequest("/chat/completions", {
    model: ROUTER_TEXT_MODEL,
    temperature: 0.7,
    max_tokens: ROUTER_CONTENT_MAX_TOKENS,
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  const json = safeJsonParse(response.choices?.[0]?.message?.content || "");
  if (!json || !Array.isArray(json.slides) || !json.slides.length) {
    throw new Error("AI returned invalid content JSON.");
  }

  return { ...json, meta: { provider: "router" } };
}

async function generateImage(prompt) {
  if (!hasRouterKey) {
    const text = encodeURIComponent(prompt.slice(0, 80));
    return {
      imageUrl: `https://placehold.co/1024x1024/1e293b/f8fafc?text=${text}`,
      provider: "placeholder",
    };
  }

  try {
    const result = await routerRequest("/images/generations", {
      model: ROUTER_IMAGE_MODEL,
      prompt,
      size: "1024x1024",
    });
    const b64 = result.data?.[0]?.b64_json;
    const url = result.data?.[0]?.url;
    if (url) return { imageUrl: url, provider: "router-url" };
    if (b64) return { imageUrl: `data:image/png;base64,${b64}`, provider: "router-b64" };
  } catch {
    // Some router providers may not support image generation endpoint.
  }

  const fallbackText = encodeURIComponent(prompt.slice(0, 80));
  return {
    imageUrl: `https://placehold.co/1024x1024/1e293b/f8fafc?text=${fallbackText}`,
    provider: "placeholder",
  };
}

async function regenerateSlide({ idea, slideIndex, currentSlide }) {
  if (!hasRouterKey) {
    return {
      heading: `${currentSlide.heading} (Refreshed)`,
      subtext: currentSlide.subtext,
      visualIdea: currentSlide.visualIdea,
      prompt: currentSlide.prompt,
      cta: currentSlide.cta || "",
    };
  }

  const prompt = `Regenerate one carousel slide in JSON only.
Topic: ${idea}
Slide position: ${slideIndex + 1}
Current slide:
${JSON.stringify(currentSlide)}

Return:
{
  "heading": "string",
  "subtext": "string",
  "visualIdea": "string",
  "prompt": "string",
  "cta": "optional string"
}
Keep concise and parent-friendly.`;

  const response = await routerRequest("/chat/completions", {
    model: ROUTER_TEXT_MODEL,
    temperature: 0.8,
    max_tokens: ROUTER_SLIDE_MAX_TOKENS,
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });
  const json = safeJsonParse(response.choices?.[0]?.message?.content || "");
  if (!json?.heading || !json?.subtext) {
    throw new Error("Invalid regenerated slide payload.");
  }
  return json;
}

module.exports = {
  generateCarouselContent,
  generateImage,
  regenerateSlide,
};
