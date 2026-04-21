# Social Media Studio

Social Media Studio is a full-stack web app that converts a rough concept into polished, editable social creatives for educational brands.

## Stack

- Frontend: React + Vite + Tailwind CSS + Framer Motion + Zustand
- Backend: Node.js + Express
- AI: Router API (OpenRouter-compatible chat + optional image endpoint, with local fallback if key is missing)
- Export: PNG and ZIP via `html-to-image`, `file-saver`, and `jszip`

## Project Structure

- `frontend/` - React client
- `backend/` - Express API
- `components/` - shared component notes/placeholders
- `api/` - shared API notes/placeholders
- `utils/` - shared utility notes/placeholders

## Setup

### 1) Install dependencies

```bash
cd frontend
npm install

cd ../backend
npm install
```

### 2) Configure environment

Create `backend/.env`:

```env
PORT=8787
FRONTEND_ORIGIN=http://localhost:5173
ROUTER_API_KEY=your_openrouter_api_key
ROUTER_BASE_URL=https://openrouter.ai/api/v1
ROUTER_TEXT_MODEL=openai/gpt-4.1-mini
ROUTER_IMAGE_MODEL=openai/gpt-image-1
```

Optional `frontend/.env`:

```env
VITE_API_URL=http://localhost:8787
```

### 3) Start backend

```bash
cd backend
npm run dev
```

### 4) Start frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## Example Demo Input

```
Carousel for parents about why kids forget what they learn — explain forgetting curve — end with spaced repetition
```

## Example Output

- Title: Learning That Sticks: A Parent-Friendly Guide
- 7-slide carousel structure:
  - Slide 1: Hook
  - Slides 2-6: Educational explanation/story
  - Final slide: CTA
- Each slide includes:
  - heading
  - subtext
  - visual idea
  - image prompt and generated image

## Features Included

- Rough idea -> structured AI carousel output
- Format switching (`post`, `story`, `carousel`)
- Slide-by-slide AI image generation
- Drag and edit slide text blocks and image area
- Per-slide regeneration + full-carousel regeneration
- Brand themes and consistent tones/colors
- Save project snapshots in local storage
- Export current slide as PNG
- Download all slides as ZIP

## Notes

- If `ROUTER_API_KEY` is missing, the app still works using intelligent fallback content and placeholder images.
# cuemath
