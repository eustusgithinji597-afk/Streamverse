# Streamverse Platform - Complete System Map

## Project Overview
**Streamverse** is a modern, full-stack movie and TV show discovery platform with real-time community features, built with Next.js 15, Firebase, TMDB API, and ShadCN UI components.

---

## Architecture Overview

### Technology Stack
- **Frontend**: Next.js 15.5.9 (React 18.3.1)
- **Backend/Database**: Firebase (Auth, Firestore, Storage)
- **API**: The Movie Database (TMDB) API v3
- **Styling**: Tailwind CSS 3.4.1 + ShadCN UI components
- **Forms**: React Hook Form + Zod validation
- **UI Framework**: Radix UI primitive components
- **Charts**: Recharts 2.15.1
- **State Management**: React Context API
- **Authentication**: Firebase Auth (Email/Password + Google OAuth)

---

## Complete File Structure

```
streamverse/
├── src/
│   ├── app/                          # Next.js app directory (server & client routes)
│   │   ├── layout.tsx               # Root layout with AppProvider
│   │   ├── globals.css              # Global styles & theme variables
│   │   ├── page.tsx                 # Home page - trending content
│   │   ├── login/page.tsx           # Authentication page
│   │   ├── signup/page.tsx          # Signup redirect
│   │   ├── profile/page.tsx         # User profile dashboard
│   │   ├── discover/page.tsx        # Advanced discovery with filters
│   │   ├── search/[...query]/page.tsx   # Search results
│   │   ├── movie/[id]/page.tsx      # Movie detail page
│   │   ├── tv/[id]/page.tsx         # TV show detail page
│   │   ├── favorites/page.tsx       # Favorites collection
│   │   ├── watchlist/page.tsx       # Watchlist collection
│   │   ├── watch-history/page.tsx   # View history
│   │   ├── terms/page.tsx           # Terms of service
│   │   └── privacy/page.tsx         # Privacy policy
│   │
│   ├── components/
│   │   ├── ui/                      # ShadCN UI components (pre-built)
│   │   │   ├── accordion.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── calendar.tsx
│   │   │   ├── card.tsx
│   │   │   ├── carousel.tsx
│   │   │   ├── chart.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── collapsible.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── menubar.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── radio-group.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── table.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   └── tooltip.tsx
│   │   ├── auth/
│   │   │   └── auth-form.tsx        # Unified signup/signin form
│   │   ├── layout/
│   │   │   ├── header.tsx           # Navigation header with search
│   │   │   └── user-nav.tsx         # User dropdown menu
│   │   ├── movie/
│   │   │   ├── hero-section.tsx     # Large featured section
│   │   │   ├── movie-card.tsx       # Individual media item card
│   │   │   ├── movie-carousel.tsx   # Horizontal scrolling carousel
│   │   │   ├── watch-modal.tsx      # Watch room with ratings/comments
│   │   │   ├── star-rating.tsx      # Interactive star rating widget
│   │   │   └── ad-placeholder.tsx   # Google AdSense container
│   │   ├── search/
│   │   │   └── search-bar.tsx       # Search with live preview
│   │   └── filter/
│   │       └── filter-sheet.tsx     # Advanced filter panel
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── use-favorites.ts         # Manage favorites with Firestore
│   │   ├── use-watchlist.ts         # Manage watchlist
│   │   ├── use-watch-history.ts     # Track viewing history
│   │   ├── use-ratings.ts           # Submit and display ratings
│   │   ├── use-comments.ts          # Comment functionality
│   │   ├── use-toast.ts             # Toast notifications
│   │   └── use-mobile.tsx           # Responsive detection
│   │
│   ├── lib/
│   │   ├── firebase.ts              # Firebase initialization
│   │   ├── firestore.ts             # Firestore operations
│   │   ├── tmdb.ts                  # TMDB API client
│   │   ├── types.ts                 # TypeScript interfaces
│   │   ├── user.ts                  # User profile operations
│   │   ├── auth-errors.ts           # Auth error messages
│   │   ├── utils.ts                 # Utility functions (cn())
│   │   ├── countries.ts             # Country list for filters
│   │   └── placeholder-images.ts    # Image fallbacks
│   │
│   └── context/
│       └── app-context.tsx          # Global auth context
│
├── docs/
│   └── blueprint.md                 # Project specifications
├── public/                          # Static assets
├── firestore.rules                 # Firestore security rules
├── apphosting.yaml                 # Firebase hosting config
├── components.json                 # ShadCN CLI config
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.ts              # Tailwind theme
├── postcss.config.mjs              # PostCSS config
├── next.config.ts                  # Next.js configuration
└── .env.example                    # Environment variables template
```

---

## Feature Implementation Status

### Core Features
- ✅ **Authentication**: Email/Password + Google OAuth via Firebase
- ✅ **Home Page**: Trending movies/TV shows with hero section
- ✅ **Search**: Real-time search with autocomplete suggestions
- ✅ **Discovery**: Advanced filters by genre, year, rating, country
- ✅ **Detail Pages**: Full movie/TV show information
- ✅ **Watch Modal**: Trailer playback + watch room

### User Collections
- ✅ **Favorites**: Save favorite titles
- ✅ **Watchlist**: Queue titles to watch
- ✅ **Watch History**: Track viewing activity

### Community Features
- ✅ **Ratings**: 10-star rating system with aggregation
- ✅ **Comments**: Community discussion threads
- ✅ **User Profiles**: Display stats and recent activity

### UI/UX
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Dark Mode**: Styled with dark theme by default
- ✅ **Animations**: Smooth transitions and loading states
- ✅ **Toast Notifications**: User feedback system
- ✅ **Ad Integration**: Google AdSense placeholder

---

## Data Models

### Firebase Firestore Structure
```
/users/{userId}
  - displayName: string
  - email: string
  - photoURL: string | null
  - authProvider: string
  - lastLogin: Timestamp
  - createdAt: Timestamp
  
  /favorites/{mediaId}
    - mediaId: number
    - mediaType: 'movie' | 'tv'
    - mediaItem: MediaItem
    - addedAt: Timestamp
    
  /watchlist/{mediaId}
    - mediaId: number
    - mediaType: 'movie' | 'tv'
    - mediaItem: MediaItem
    - addedAt: Timestamp
    
  /history/{entryId}
    - mediaId: number
    - mediaType: 'movie' | 'tv'
    - mediaItem: MediaItem
    - watchedAt: Timestamp

/ratings/{userId_mediaType_mediaId}
  - userId: string
  - mediaId: string
  - mediaType: 'movie' | 'tv'
  - rating: number (1-10)
  - createdAt: Timestamp

/comments/{commentId}
  - userId: string
  - userDisplayName: string
  - userPhotoURL: string | null
  - mediaId: string
  - mediaType: 'movie' | 'tv'
  - comment: string
  - createdAt: Timestamp
```

---

## API Integrations

### The Movie Database (TMDB) v3
**Endpoints Used:**
- `GET /trending/{media_type}/{time_window}` - Trending content
- `GET /movie/popular` - Popular movies
- `GET /movie/top_rated` - Top-rated movies
- `GET /tv/popular` - Popular TV shows
- `GET /movie/{id}` - Movie details with videos & watch providers
- `GET /tv/{id}` - TV show details with videos & watch providers
- `GET /search/multi` - Multi-type search
- `GET /genre/{type}/list` - Genre listing
- `GET /discover/{type}` - Advanced discovery with filters

**Auth**: API key authentication (environment variable)

### Firebase Authentication
- Email/Password sign-up and sign-in
- Google OAuth integration
- Session persistence
- User profile management

### Firebase Firestore
- User data storage
- Collection management
- Real-time listeners for favorites/watchlist
- Transactional rating updates

---

## Security & Privacy

### Firestore Rules
- Users can only read/write their own subcollections
- Ratings are public read, private write
- Comments are public read, user-restricted modify
- Cache and settings are server-only

### Best Practices Implemented
- Client-side form validation with Zod
- Protected routes (context-based)
- Error handling for API failures
- Secure password requirements
- HTTPS-only communication

---

## Performance Optimizations

- **Image Optimization**: Next.js Image component with TMDB CDN
- **Code Splitting**: Route-based splitting with Next.js
- **Caching**: TMDB responses cached for 1-12 hours
- **Lazy Loading**: Carousels and modals load on demand
- **ISR**: Incremental Static Regeneration for detail pages

---

## Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| next | 15.5.9 | React framework |
| firebase | 10.12.2 | Backend & auth |
| react-hook-form | 7.54.2 | Form handling |
| zod | 3.24.2 | Schema validation |
| recharts | 2.15.1 | Charts/stats |
| embla-carousel-react | 8.6.0 | Carousel component |
| lucide-react | 0.475.0 | Icon library |
| tailwindcss | 3.4.1 | CSS framework |
| date-fns | 3.6.0 | Date utilities |

---

## Environment Configuration

**Required Environment Variables:**
```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
TMDB_API_KEY=
```

---

## Deployment Targets

- **Primary**: Firebase Hosting (via apphosting.yaml)
- **Alternative**: Vercel, Netlify, or any Node.js host

---

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (Turbopack) on port 9002 |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run linting |
| `npm run typecheck` | TypeScript validation |
| `npm run genkit:dev` | Start Genkit AI dev server |

---

## Next Steps & Enhancements

### Completed Features
✅ Complete authentication system  
✅ Full TMDB API integration  
✅ User collections (favorites, watchlist, history)  
✅ Community features (ratings, comments)  
✅ Advanced filtering and search  
✅ Responsive design  

### Potential Future Enhancements
- 🔄 User follow/social features
- 🔄 Personalized recommendations
- 🔄 Watchlist sharing
- 🔄 List creation (custom collections)
- 🔄 Mobile app (React Native)
- 🔄 Email notifications
- 🔄 Dark/Light theme toggle
- 🔄 Multi-language support
- 🔄 Viewing parties (synchronized watching)

---

## Support & Documentation

- **Firebase Setup**: https://firebase.google.com
- **TMDB API**: https://www.themoviedb.org/settings/api
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com
- **ShadCN UI**: https://ui.shadcn.com
