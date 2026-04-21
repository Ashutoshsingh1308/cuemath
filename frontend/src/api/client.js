const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8787";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `Request failed: ${response.status}`);
  }
  return response.json();
}

export const api = {
  generateContent: (idea, template) =>
    request("/api/generate/content", {
      method: "POST",
      body: JSON.stringify({ idea, template }),
    }),
  generateImage: (prompt) =>
    request("/api/generate/image", {
      method: "POST",
      body: JSON.stringify({ prompt }),
    }),
  regenerateSlide: (idea, slideIndex, currentSlide) =>
    request("/api/generate/slide", {
      method: "POST",
      body: JSON.stringify({ idea, slideIndex, currentSlide }),
    }),
};
