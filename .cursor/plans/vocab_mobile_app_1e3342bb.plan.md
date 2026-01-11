---
name: Vocab Mobile App
overview: Build a React Native Expo mobile app for vocabulary management with Supabase authentication (email/password + OAuth), card-based vocab list UI, and full CRUD operations. The app will follow the provided project structure and integrate with the existing backend API.
todos:
  - id: setup-project
    content: Initialize project structure, package.json, tsconfig.json, babel.config.js, tailwind.config.js, app.json with URL scheme (vocab-app) for OAuth, and environment configuration (use LAN IP for API_URL)
    status: completed
  - id: core-infrastructure
    content: 'Create core utilities: lib/utils.ts (cn function), lib/supabase.ts, lib/axios.ts, lib/query.ts, and global types'
    status: completed
    dependencies:
      - setup-project
  - id: ui-components
    content: 'Build base UI components: Button, Input, Card, Checkbox, Text, and Layout component with SafeArea'
    status: completed
    dependencies:
      - core-infrastructure
  - id: auth-feature
    content: 'Implement authentication: Supabase client, auth hooks, SignIn/SignUp screens, OAuth buttons, auth services, and Zustand store'
    status: completed
    dependencies:
      - ui-components
      - core-infrastructure
  - id: navigation
    content: Setup React Navigation with auth flow and protected routes
    status: completed
    dependencies:
      - auth-feature
  - id: vocab-feature
    content: 'Build vocab feature: types, hooks (useVocabList, useVocabMutation), VocabCard component matching inventory UI, VocabList with FlashList, AddEditVocab modal with react-hook-form + zod validation, and vocab services'
    status: completed
    dependencies:
      - navigation
      - ui-components
  - id: screens
    content: 'Create main screens: AuthScreen, VocabListScreen with search/filters, and AddEditVocabScreen'
    status: completed
    dependencies:
      - vocab-feature
  - id: app-entry
    content: Setup App.tsx with all providers (NativeWind, React Query, Navigation, Auth) and configure linking setup with prefixes for Supabase OAuth redirects
    status: completed
    dependencies:
      - screens
  - id: api-integration
    content: 'Implement API services matching web app structure: base API config, vocab endpoints, auth endpoints, and query parameter utilities'
    status: completed
    dependencies:
      - core-infrastructure
---

# Vocab Mobile App Implementation Plan

## Overview

Create a React Native Expo mobile application for vocabulary management with:

- Supabase authentication (email/password + OAuth providers)
- Card-based vocab list UI (similar to inventory management design)
- Full CRUD operations for vocabs
- Integration with existing backend API at `http://localhost:3001/api`

## Architecture

### Project Structure

```
vocab-mobile/
├── assets/                    # Static assets
├── src/
│   ├── components/
│   │   ├── ui/                # Base UI components (Button, Input, Card, etc.)
│   │   └── Layout.tsx         # SafeArea wrapper
│   ├── features/
│   │   ├── auth/              # Authentication feature
│   │   │   ├── components/    # SignIn, SignUp, OAuth buttons
│   │   │   ├── hooks/         # useAuth, useSupabaseAuth
│   │   │   └── types.ts       # Auth types
│   │   └── vocab/             # Vocabulary feature
│   │       ├── components/    # VocabCard, VocabList, AddEditVocab
│   │       ├── hooks/         # useVocabList, useVocabMutation
│   │       └── types.ts       # Vocab types
│   ├── lib/
│   │   ├── axios.ts           # Axios instance with interceptors
│   │   ├── query.ts           # React Query client config
│   │   ├── supabase.ts        # Supabase client
│   │   └── utils.ts           # cn() utility for NativeWind
│   ├── navigation/            # React Navigation setup
│   ├── screens/               # Screen components
│   ├── services/              # API service functions
│   ├── store/                 # Zustand global state
│   └── types/                 # Global TypeScript types
├── App.tsx                    # Entry point with providers
├── babel.config.js
├── tailwind.config.js
└── package.json
```

## Implementation Steps

### 1. Project Setup & Configuration

- Create `package.json` with all required dependencies
- Setup `tsconfig.json` with path aliases (`@/` for `src/`)
- Configure `babel.config.js` for Expo and NativeWind
- Setup `tailwind.config.js` for NativeWind
- Create `app.json` for Expo configuration
  - Configure URL Scheme in app.json (scheme: "vocab-app") for OAuth Deep Linking
- Setup environment variables (Note: Use LAN IP 192.168.x.x for API_URL, not localhost)

### 2. Core Infrastructure

- **`src/lib/utils.ts`**: `cn()` function using `clsx` and `tailwind-merge`
- **`src/lib/supabase.ts`**: Supabase client initialization
- **`src/lib/axios.ts`**: Axios instance with:
  - Base URL from `EXPO_PUBLIC_API_URL`
  - Request interceptor to add auth token from AsyncStorage
  - Response interceptor for token refresh handling
- **`src/lib/query.ts`**: React Query client configuration
- **`src/types/`**: Global TypeScript definitions (auth, vocab, API response types)

### 3. Base UI Components (`src/components/ui/`)

Create shadcn-style components using NativeWind:

- `Button.tsx` - Variants: default, outline, ghost, destructive
- `Input.tsx` - Text input with proper styling
- `Card.tsx` - Card container component
- `Checkbox.tsx` - Checkbox component
- `Text.tsx` - Typography component
- `index.ts` - Barrel exports

### 4. Authentication Feature (`src/features/auth/`)

- **Types** (`types.ts`): `TUser`, `TSigninData`, `TSignupData`, `TAuthResponse`
- **Supabase Client** (`lib/supabase.ts`): Initialize with env vars
- **Hooks**:
  - `useSupabaseAuth.ts`: Handle Supabase OAuth flows
  - `useAuth.ts`: Main auth hook using React Query + Zustand
- **Components**:
  - `SignInScreen.tsx`: Email/password form + OAuth buttons (Google, Apple)
  - `SignUpScreen.tsx`: Registration form + OAuth
  - `OAuthButton.tsx`: Reusable OAuth provider button
- **Services** (`services/auth.ts`): API calls for signin/signup/verify/signout
- **Store** (`store/auth.ts`): Zustand store for auth state

### 5. Navigation Setup (`src/navigation/`)

- Create `AppNavigator.tsx` with React Navigation Native Stack
- Auth flow: SignIn → SignUp
- Main flow: VocabList → VocabDetail → AddEditVocab
- Protected routes with auth check

### 6. Vocabulary Feature (`src/features/vocab/`)

- **Types** (`types.ts`): `TVocab`, `TCreateVocab`, `TTextTarget` (from web app)
- **Hooks**:
  - `useVocabList.ts`: React Query hook for fetching vocabs with pagination/filtering
  - `useVocabMutation.ts`: React Query mutations for create/update/delete
- **Components**:
  - `VocabCard.tsx`: Card component matching inventory UI design:
    - Checkbox on left
    - Vocab ID (e.g., "V123")
    - Action icons (view, duplicate, delete, edit) on right
    - Details section: textSource, textTargets, language codes, subjects
    - Status indicator (if applicable)
  - `VocabList.tsx`: FlashList container with cards
  - `AddEditVocabModal.tsx`: Form for creating/editing vocabs (Use react-hook-form + zod for validation)
  - `VocabDetailModal.tsx`: View-only modal with full vocab details
- **Services** (`services/vocab.ts`): API functions for all vocab operations

### 7. Screens (`src/screens/`)

- `AuthScreen.tsx`: Container for SignIn/SignUp
- `VocabListScreen.tsx`: Main screen with search, filters, and vocab list
- `AddEditVocabScreen.tsx`: Full-screen form for add/edit

### 8. Layout Component (`src/components/Layout.tsx`)

- SafeAreaView wrapper
- Consistent padding/spacing
- Status bar configuration

### 9. App Entry Point (`App.tsx`)

- Setup providers:
  - NativeWind provider
  - React Query provider
  - Navigation container
  - Auth context/provider
- Initialize auth state on mount
- Configure linking setup: { prefixes: [Linking.createURL('/')] } for Supabase Redirects

### 10. API Integration

- **`src/services/api.ts`**: Base API configuration
- **`src/services/vocab.ts`**: Vocab API endpoints matching web app structure
- **`src/services/auth.ts`**: Auth API endpoints
- Query parameter building utility (from web app's `api-config.ts`)

## Key Implementation Details

### Authentication Flow

1. **Email/Password**: Direct API call to `/auth/signin` or `/auth/signup`
2. **OAuth**:

   - Use Supabase `signInWithOAuth()` for provider selection
   - Handle OAuth callback in app
   - Sync tokens with backend via `/auth/oauth/sync`
   - Store tokens in AsyncStorage

### Vocab Card Design (Based on Image)

- White card on light gray background
- Top row: Checkbox | ID | Action icons (eye, duplicate, trash, edit)
- Details section with label-value pairs:
  - Text Source
  - Text Targets (as badges/chips)
  - Source/Target Language Codes
  - Subjects (if available)
  - Status indicator (if applicable)

### State Management

- **Zustand**: Global auth state, selected vocabs for bulk operations
- **React Query**: Server state (vocabs list, mutations)
- **AsyncStorage**: Persist auth tokens

### Error Handling

- Try-catch wrappers in all API calls
- Error boundaries for React components
- User-friendly error messages
- Network error handling

## Environment Variables

```
EXPO_PUBLIC_API_URL=http://192.168.x.x:3001/api  # Use LAN IP, not localhost
EXPO_PUBLIC_SUPABASE_URL=<your-supabase-url>
EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

## Dependencies to Install

All dependencies from user's package.json specification, plus:

- `@supabase/supabase-js` for Supabase client
- `expo-linking` for OAuth deep linking
- `expo-web-browser` for OAuth flows
- `react-hook-form` for form management
- `@hookform/resolvers` for zod integration with react-hook-form

## Testing Considerations

- Test OAuth flows on physical devices (required for some providers)
- Test API connectivity with backend
- Verify card UI matches design requirements
- Test CRUD operations end-to-end
