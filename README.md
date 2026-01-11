# Vocab Mobile App

A React Native Expo mobile application for vocabulary management with Supabase authentication and full CRUD operations.

## Features

- 🔐 Authentication (Email/Password + OAuth via Supabase)
- 📱 Card-based vocab list UI
- ✏️ Full CRUD operations for vocabs
- 🔍 Search and filter functionality
- 📊 React Query for data fetching and caching
- 🎨 NativeWind for styling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file in the root directory:
```
EXPO_PUBLIC_API_URL=http://192.168.x.x:3001/api
EXPO_PUBLIC_SUPABASE_URL=your-supabase-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

**Note:** Use your LAN IP (192.168.x.x) instead of localhost for API_URL to allow mobile devices to connect.

3. Start the development server:
```bash
npm start
```

## Project Structure

```
vocab-mobile/
├── src/
│   ├── components/       # UI components
│   ├── features/         # Feature modules (auth, vocab)
│   ├── lib/              # Core utilities
│   ├── navigation/       # Navigation setup
│   ├── screens/         # Screen components
│   ├── services/         # API services
│   ├── store/            # Zustand stores
│   └── types/            # TypeScript types
├── App.tsx               # Entry point
└── package.json
```

## Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation
- React Query
- Zustand
- NativeWind (Tailwind CSS)
- Supabase
- React Hook Form + Zod
