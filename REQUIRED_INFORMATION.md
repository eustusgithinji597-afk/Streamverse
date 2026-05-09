# Streamverse - Information & Configuration Needed

## What You Need To Provide

To get Streamverse fully operational, you'll need to obtain and configure the following credentials:

---

## 1. Firebase Credentials (REQUIRED)

**Where to get it:**
- Go to https://console.firebase.google.com
- Create a new project or select existing one
- Go to Project Settings → Service Accounts
- You should already have these in your Firebase project

**What you need:**
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456:web:abcdef123456
```

**Add these to:** `.env.local` file

---

## 2. TMDB API Key (REQUIRED)

**Where to get it:**
- Go to https://www.themoviedb.org/settings/api
- Sign up for a free account if needed
- Create an API key
- You already have this: `f3291b237edb181fdbed9d3fdc66f768`

**What you need:**
```
NEXT_PUBLIC_TMDB_API_KEY=f3291b237edb181fdbed9d3fdc66f768
```

**Already configured in:** `src/lib/tmdb.ts`

---

## 3. Firebase Setup Required

Before running the app, you must have configured in Firebase Console:

### 3.1 Authentication
- ✅ Email/Password sign-in enabled
- ✅ Google OAuth configured
- ✅ Authorized domains (add `localhost:9002` for local dev)

### 3.2 Firestore Database
- ✅ Real-time database created
- ✅ Security rules deployed (copy from `firestore.rules`)
- ✅ Indexes created (Firebase will prompt you to create them when needed)

### 3.3 Storage (Optional for user uploads)
- ✅ Cloud Storage bucket enabled

---

## 4. Google OAuth Configuration

**In Firebase Console:**
1. Authentication → Sign-in method → Google
2. Enable Google sign-in
3. Add OAuth Consent Screen
4. Add authorized redirect URIs:
   - `http://localhost:9002`
   - `http://localhost:3000`
   - Your production domain (e.g., `https://yourapp.com`)

---

## 5. Environment File Setup

1. **Create `.env.local` file** in project root:
   ```bash
   cp .env.example .env.local
   ```

2. **Fill in your credentials:**
   ```
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
   NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
   
   # TMDB API
   NEXT_PUBLIC_TMDB_API_KEY=YOUR_TMDB_API_KEY
   
   # Google AdSense (optional)
   NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```

3. **DO NOT commit** `.env.local` to version control

---

## Common Issues & Solutions

### Issue: "Firebase config is missing"
**Solution:** Ensure all NEXT_PUBLIC_* variables are in `.env.local`

### Issue: "TMDB API is not working"
**Solution:** Verify your TMDB API key is valid at https://www.themoviedb.org/settings/api

### Issue: "Google sign-in fails"
**Solution:** 
1. Check Firebase Console authorized domains
2. Ensure Google OAuth is enabled
3. Check browser console for specific error

### Issue: "Firestore operations fail"
**Solution:**
1. Deploy security rules from `firestore.rules`
2. Create Firestore database if not exists
3. Check that database has Realtime mode enabled (not Datastore)

### Issue: "Images not loading"
**Solution:** 
1. Verify TMDB API key is correct
2. Check `next.config.ts` allows TMDB domain
3. Ensure poster/backdrop paths exist in API response

---

## Quick Checklist

Before running `npm run dev`, verify:

- [ ] Firebase project created
- [ ] Firebase credentials obtained
- [ ] TMDB API key obtained
- [ ] `.env.local` file created with all credentials
- [ ] Firebase Authentication enabled (Email + Google)
- [ ] Firestore database created
- [ ] Security rules deployed
- [ ] Google OAuth redirect URIs configured
- [ ] Node.js 18+ installed
- [ ] npm dependencies installed (`npm install`)

---

## Verification Steps

### 1. Test Firebase Connection
```bash
npm run dev
# Go to http://localhost:9002/login
# Try signing up with email
```

### 2. Test TMDB API
```bash
# Home page should show movies
# Search should work
# Movie details should load
```

### 3. Test Authentication
- [ ] Sign up with email works
- [ ] Sign in with email works
- [ ] Google sign-in works
- [ ] Session persists on refresh

### 4. Test Collections
- [ ] Add to favorites works
- [ ] Add to watchlist works
- [ ] Leave comments works
- [ ] Submit ratings works

---

## What's Already Done

✅ Complete source code implemented  
✅ All components created  
✅ All pages created  
✅ Database structure defined  
✅ Security rules configured  
✅ TypeScript types defined  
✅ Utility functions created  
✅ Custom hooks created  
✅ Error handling implemented  
✅ Performance optimizations added  

**What YOU need to do:**  
1. Create Firebase project
2. Get credentials
3. Create `.env.local` file
4. Run `npm install`
5. Run `npm run dev`

---

## Support Resources

- **Firebase Setup**: https://firebase.google.com/docs/setup/web
- **TMDB API**: https://www.themoviedb.org/settings/api
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com

---

**Ready? Follow the checklist above and you'll be live! 🚀**
