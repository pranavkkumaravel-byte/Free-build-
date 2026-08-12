# Free Build — Language Learning App

This repository is a starter scaffold for a language learning web application (Next.js + TypeScript + Tailwind + Prisma).

Goals:
- Fullstack prototype with lessons, flashcards, practice mode, and SRS reviews
- Auth with NextAuth
- PostgreSQL (Prisma) for production, SQLite for local dev

Getting started (local):

1. Install

   npm install

2. Set environment variables

   Copy .env.example to .env and edit DATABASE_URL, NEXTAUTH_URL, NEXTAUTH_SECRET

3. Run the dev server

   npm run dev

4. Prisma migrations (local dev using SQLite)

   npx prisma migrate dev --name init

What's included:
- Next.js app (app directory) with a simple landing page
- Tailwind CSS configured
- Prisma schema with basic data models
- README with setup

Next steps I'll implement: auth (NextAuth), lesson CRUD, practice UI, SRS logic, and CI.
