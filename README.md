# Streamverse

Streamverse is a modern movie and TV show discovery platform built with Next.js, Firebase, and TMDB.

## Features

- **Discover**: Browse trending movies and TV shows.
- **Search**: Find your favorite titles with a powerful search bar.
- **Advanced Filters**: Narrow down results by genre, year, rating, and country.
- **Watchlist & Favorites**: Save what you want to watch later.
- **Watch History**: Keep track of what you've seen.
- **Authentication**: Secure sign-in with Google or Email/Password.
- **Responsive Design**: Optimized for all devices using Tailwind CSS and ShadCN UI.

## Getting Started

1. **Prerequisites**: Ensure you have Node.js installed.
2. **Setup**: Clone the repository and run `npm install`.
3. **Environment Variables**: Add your Firebase and TMDB credentials to `.env`.
4. **Run Development Server**: `npm run dev`

## How to Transfer to GitHub

To push this project to your own GitHub repository, follow these steps in your terminal:

1. **Create a Repository**: Go to [GitHub](https://github.com/new) and create a new, empty repository.
2. **Initialize Git**:
   ```bash
   git init
   ```
3. **Add Files**:
   ```bash
   git add .
   ```
4. **Commit Changes**:
   ```bash
   git commit -m "Initial commit from Firebase Studio"
   ```
5. **Set Main Branch**:
   ```bash
   git branch -M main
   ```
6. **Link to GitHub**:
   Replace `<YOUR_GITHUB_URL>` with the URL of the repository you created.
   ```bash
   git remote add origin <YOUR_GITHUB_URL>
   ```
7. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```

## Technologies Used

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Components**: ShadCN UI
- **Backend**: Firebase (Auth, Firestore)
- **Data Source**: TMDB API
- **AI Integration**: Genkit
