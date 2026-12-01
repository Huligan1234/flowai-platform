# FlowAI Platform

MVP foundation for a multilingual AI automation SaaS.

## Structure
- `frontend/`: Next.js + TypeScript + Tailwind starter
- `backend/`: FastAPI starter
- `database/`: Supabase SQL schema
- `telegram-bot/`: reserved for the Telegram bot
- `automation/`: reserved for n8n workflows

## First setup
1. Create a Supabase project.
2. Copy `frontend/.env.example` to `frontend/.env.local` and fill in the Supabase URL and anon key.
3. Copy `backend/.env.example` to `backend/.env` and fill in the Supabase URL and service role key. Never expose the service role key in the frontend.
4. Run the SQL in `database/001_initial_schema.sql` in Supabase SQL Editor.
5. Start the frontend and backend using their READMEs.

This is a starter scaffold, not a production-ready deployment. Configure Supabase Auth, email verification, RLS, secrets, rate limits and backups before public launch.
