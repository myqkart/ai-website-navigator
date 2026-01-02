# AI Website Navigator - Frontend (Next.js)

## Setup

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Create `.env.local` file:
```bash
cp .env.example .env.local
```

3. Update `.env.local` if your backend runs on a different port:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

## Features

- 🤖 **Real-time AI Chat**: Powered by Claude API
- 💬 **Intelligent Responses**: AI analyzes entire website content
- 🎯 **Smart Section Detection**: Automatically suggests relevant sections
- 📱 **Responsive Design**: Works on desktop and mobile
- ⚡ **Fast & Modern**: Built with Next.js 14 and React 18
- 🎨 **Beautiful UI**: Styled with Tailwind CSS

## Project Structure

```
src/
├── app/              # Next.js app directory
│   ├── page.tsx      # Main page
│   ├── layout.tsx    # Root layout
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── ChatPanel.tsx
│   ├── ChatMessage.tsx
│   ├── TypingIndicator.tsx
│   ├── SectionModal.tsx
│   └── Website.tsx
├── lib/             # Utility functions
│   └── api.ts       # API client
└── types/           # TypeScript types
    └── index.ts
```
