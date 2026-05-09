# Streamverse Development & Deployment Guide

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Firebase account
- TMDB API key
- Git

### Installation

```bash
# Clone the repository (or use with existing project)
cd streamverse

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local with your credentials
```

### Configuration

1. **Firebase Setup**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project or use existing
   - Enable Firebase Authentication (Email/Password + Google OAuth)
   - Create a Firestore database
   - Copy your project credentials to `.env.local`

2. **TMDB API Key**
   - Register at [The Movie Database](https://www.themoviedb.org)
   - Go to Settings → API
   - Copy your API key to `.env.local`

3. **Google OAuth Setup**
   - In Firebase Console → Authentication → Sign-in method
   - Enable Google sign-in
   - Add authorized domains

### Development

```bash
# Start development server (runs on port 9002 with Turbopack)
npm run dev

# Typecheck
npm run typecheck

# Linting
npm run lint

# Start Genkit AI server (optional)
npm run genkit:dev
```

Visit `http://localhost:9002` in your browser.

---

## Project Structure Guide

### Key Directories

**`src/app/`** - Next.js app routes (server & client components)
- Page files are automatically routes
- `page.tsx` - Route component
- `layout.tsx` - Shared layout
- Dynamic routes use `[param]` syntax

**`src/components/`** - Reusable React components
- UI components from ShadCN UI
- Feature-specific components
- Always mark client components with `"use client"`

**`src/hooks/`** - Custom React hooks
- Manage state and side effects
- Firebase integration hooks
- DOM interaction hooks

**`src/lib/`** - Utility functions and API clients
- `firebase.ts` - Firebase initialization
- `firestore.ts` - Database operations
- `tmdb.ts` - Movie API integration
- `validators.ts` - Input validation utilities
- `logger.ts` - Logging utility
- `cache.ts` - Caching utility

**`src/context/`** - React Context for global state
- `app-context.tsx` - Authentication context

---

## Development Workflows

### Adding a New Page

1. Create directory: `src/app/my-page/`
2. Create `src/app/my-page/page.tsx`:

```typescript
'use client'; // If interactive

export default function MyPage() {
  return <div>My Page</div>;
}
```

3. Route is automatically available at `/my-page`

### Adding a New Component

1. Create `src/components/my-component.tsx`:

```typescript
'use client'; // If using hooks/events

interface MyComponentProps {
  title: string;
  children?: React.ReactNode;
}

export function MyComponent({ title, children }: MyComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
```

2. Import and use in pages:

```typescript
import { MyComponent } from '@/components/my-component';

export default function Page() {
  return <MyComponent title="Hello" />;
}
```

### Adding a New Hook

1. Create `src/hooks/use-my-hook.ts`:

```typescript
'use client';

import { useState, useEffect } from 'react';

export function useMyHook() {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Setup
    return () => {
      // Cleanup
    };
  }, []);

  return { state };
}
```

2. Use in components:

```typescript
'use client';

import { useMyHook } from '@/hooks/use-my-hook';

export function MyComponent() {
  const { state } = useMyHook();
  return <div>{state}</div>;
}
```

### Fetching Data

**Server Component (default)**
```typescript
// Data is fetched on the server at build/request time
export default async function Page() {
  const data = await fetch('https://api.example.com/data');
  const json = await data.json();

  return <div>{json.title}</div>;
}
```

**Client Component**
```typescript
'use client';

import { useEffect, useState } from 'react';

export default function Page() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(r => r.json())
      .then(setData);
  }, []);

  return <div>{data?.title}</div>;
}
```

### Using Firebase

```typescript
'use client';

import { useApp } from '@/context/app-context';
import { addFavorite } from '@/lib/firestore';

export function FavoriteButton({ movie }) {
  const { user } = useApp();

  const handleFavorite = async () => {
    if (!user) return;
    await addFavorite(user.uid, movie);
  };

  return <button onClick={handleFavorite}>Favorite</button>;
}
```

### Calling TMDB API

```typescript
import { searchMoviesAndTv, getMovieDetails } from '@/lib/tmdb';

// In a server component or route handler
export default async function Page() {
  const results = await searchMoviesAndTv('Inception');
  const details = await getMovieDetails('27205');

  return <div>{/* render data */}</div>;
}
```

---

## Build & Deployment

### Production Build

```bash
# Build for production
npm run build

# Test production build locally
npm start
```

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy
firebase deploy
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Environment Variables for Production

Update production environment variables in your deployment platform:
- Firebase Console → Environment Variables
- Vercel → Settings → Environment Variables
- Or use `.env.production` locally

---

## Database Schema

### Firestore Security Rules

Located in `firestore.rules`. Automatically enforced by Firebase.

**Key Rules:**
- Users can only access their own data
- Ratings are publicly readable but user-restricted for writing
- Comments are publicly readable but user-restricted for modification

### Data Structure

```
/users/{userId}/
  ├── favorites/{mediaId}/
  ├── watchlist/{mediaId}/
  └── history/{entryId}/

/ratings/{rating_id}/
/comments/{comment_id}/
```

---

## Performance Tips

### Image Optimization
- Always use Next.js `<Image>` component
- Set `sizes` prop for responsive images
- Use TMDB CDN for movie images

### Code Splitting
- Next.js automatically splits routes
- Use `React.lazy()` for component code splitting
- Avoid large dependencies in client bundles

### Caching
- TMDB responses are cached (ISR)
- Use `useLocalStorage` for user preferences
- Implement request deduplication with `apiCache`

### Database
- Use Firestore indexes for complex queries
- Batch read operations where possible
- Implement pagination for large result sets

---

## Debugging

### Enable Debug Logs

```typescript
import { logger } from '@/lib/logger';

logger.debug('Debug message', { context: 'data' });
logger.getLogs(); // View all logs
logger.exportLogs(); // Export as JSON
```

### Browser DevTools

1. Open DevTools (F12)
2. Check Network tab for API calls
3. Check Console for errors/warnings
4. Check Application → Storage for Firebase data

### Firebase Console

- Monitor Firestore reads/writes
- Check Authentication logs
- View Security Rule violations
- Check function logs

---

## Testing

### Manual Testing Checklist

- [ ] Authentication (email/password, Google)
- [ ] Favorites add/remove
- [ ] Watchlist add/remove
- [ ] Watch history tracking
- [ ] Ratings submission
- [ ] Comments posting
- [ ] Search functionality
- [ ] Advanced filters
- [ ] Mobile responsiveness
- [ ] Dark mode appearance

### Browser Compatibility

Tested on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Common Issues & Solutions

### Issue: "TMDB API key is not defined"
**Solution:** Add your TMDB API key to `.env.local`

### Issue: Firebase authentication fails
**Solution:** 
1. Check Firebase project ID in `.env.local`
2. Verify OAuth redirect URLs in Firebase Console
3. Check browser console for specific error

### Issue: Firestore reads are failing
**Solution:**
1. Check Firestore security rules
2. Verify user is authenticated
3. Check database has Realtime mode enabled

### Issue: Images not loading from TMDB
**Solution:**
1. Verify TMDB API key is valid
2. Check `next.config.ts` has TMDB domain whitelisted
3. Ensure poster_path exists in API response

### Issue: High build size
**Solution:**
1. Check for duplicate dependencies
2. Remove unused UI components
3. Use dynamic imports for large dependencies

---

## Monitoring & Analytics

### Error Tracking

```typescript
import { logger } from '@/lib/logger';

try {
  // code
} catch (error) {
  logger.error('Operation failed', error, { context: 'important' });
}
```

### Performance Monitoring

```typescript
logger.time('operation-label', () => {
  // code to measure
}, 1000); // threshold in ms
```

### View Logs

```typescript
// In browser console
logger.getSummary(); // Get count by level
logger.exportLogs(); // Export all logs
```

---

## Security Checklist

- ✅ API keys in environment variables (not in code)
- ✅ Firestore security rules properly configured
- ✅ HTTPS enforced in production
- ✅ User input validated on client and server
- ✅ Password requirements enforced (6+ chars)
- ✅ Session management via Firebase
- ✅ CORS properly configured
- ✅ No sensitive data in localStorage

---

## Version Updates

### Check for Updates

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Update major versions
npm install -g npm-check-updates
ncu -u
npm install
```

### Key Dependencies

- Next.js: Check for breaking changes
- Firebase: Check migration guides
- Tailwind CSS: Usually backward compatible

---

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run typecheck       # TypeScript check
npm run lint            # ESLint check

# Building
npm run build           # Production build
npm start               # Start production server

# Database
firebase deploy         # Deploy to Firebase
firebase emulator:start # Local emulator (dev)

# Utilities
npm cache clean --force # Clear npm cache
npm install             # Fresh install
rm -rf .next            # Clear build cache
```

---

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Firebase Docs**: https://firebase.google.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **ShadCN UI**: https://ui.shadcn.com
- **TMDB API**: https://www.themoviedb.org/settings/api

---

## Contributing

1. Create a feature branch: `git checkout -b feature/name`
2. Make changes and commit: `git commit -m "Description"`
3. Push to branch: `git push origin feature/name`
4. Open a Pull Request

---

## License

This project is provided as-is for educational and personal use.
