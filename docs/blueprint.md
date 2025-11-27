# **App Name**: Streamverse

## Core Features:

- Email/Password Authentication: Allow users to sign up and log in using email and password through Firebase Authentication.
- Google Sign-In: Enable users to sign in using their Google accounts through Firebase Authentication.
- User Profile Storage: Store user profile information (e.g., username, email, profile picture URL) in Cloud Firestore.
- Favorites Management: Allow users to add and remove movies/series from their favorites list, storing the data in Cloud Firestore.
- Watch History Tracking: Track movies/series that users have watched, storing the watch history data in Cloud Firestore.
- TMDB API Proxy: Use Cloud Functions to proxy requests to the TMDB API, hiding the API key and controlling access.
- API Response Caching: Cache movie/series responses from the TMDB API in Cloud Functions to reduce API calls and improve performance using the LLM as a tool.

## Style Guidelines:

- Primary color: Dark, saturated purple (#6A44FF) to evoke a sense of drama and immersion, drawing on the history of stage lighting.
- Background color: Very dark desaturated purple (#151026), almost black, to enhance contrast and focus on content.
- Accent color: Deep pink (#E91E63), to complement the purple, create a modern and vibrant feel, and call attention to key interactive elements.
- Body and headline font: 'Inter' a grotesque-style sans-serif with a modern, machined, objective, neutral look; suitable for headlines or body text
- Use minimalist, consistent icons to represent different movie and series categories.
- Employ a grid-based layout with clear content separation to provide a seamless browsing experience.
- Incorporate subtle animations, such as fade-in effects, to enhance the user interface and provide feedback.