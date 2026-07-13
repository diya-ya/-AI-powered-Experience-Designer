# Unbored — AI Experience Designer

Curated evenings for when you're bored or overwhelmed. Unbored generates complete experiences — movie, playlist, food, activity, quote, and more — based on your mood, time, budget, and interests.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** + shadcn/ui + Framer Motion
- **Supabase** (Auth + Postgres)
- **OpenAI API** (structured JSON generation)

## Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run the migration in `supabase/migrations/001_initial.sql` via the SQL Editor
3. Enable **Email** auth (magic link) under Authentication → Providers
4. Optionally enable **Google** OAuth and add your redirect URL: `http://localhost:3000/auth/callback`
5. Copy your project URL and anon key

### 3. Set up OpenAI

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Add it to your environment variables

### 4. Configure environment

```bash
cp .env.local.example .env.local
```

Fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero prompt and featured vibes |
| `/dashboard` | Mood/energy/budget controls + experience generation |
| `/experience/[id]` | Generated experience card with save/share/remix |
| `/profile` | Stats, favorite vibes, history, saved experiences |
| `/community` | Coming soon placeholder |
| `/login` | Magic link + Google sign-in |

## API Routes

- `POST /api/generate` — Generate a curated experience (requires auth)
- `GET /api/experiences` — Fetch history and saved experiences
- `POST/DELETE /api/experiences/[id]/save` — Save or unsave an experience
- `PATCH /api/profile` — Update profile and favorite vibes

## Project Structure

```
app/                  # Pages and API routes
components/           # UI components (landing, dashboard, experience, profile)
lib/                  # Schemas, prompts, Supabase, OpenAI clients
supabase/migrations/  # Database schema
```

## License

MIT
