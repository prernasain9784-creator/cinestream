# CineStream – Media Explorer

## 1. Project Overview
CineStream is a movie discovery web application that helps users
explore popular movies, search for movies, save favourites and
get AI-powered movie recommendations based on their mood.

## 2. Main Features
- Browse popular movies.
- Search movies by title.
- AI-powered Mood Matcher.
- Get movie recommendations based on mood.
- Add and remove movies from favourites.
- Save favourites using Local Storage.
- Responsive and modern dark-themed interface.
- Infinite scrolling for movie discovery.
- Lazy loading of movie posters.

## 3. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js
- REST API

### External APIs
- TMDB API – Movie information and posters.
- Google Gemini API – AI movie recommendations.

## 4. AI Mood Matcher Prompt

Recommend one well-known movie based on the
user's mood.

Return only the movie title.
Do not add quotes or explanations.

## 5. API Endpoints

- GET /api/health
- GET /api/movies/popular
- GET /api/movies/search
- GET /api/movies/search-title
- POST /api/ai/mood-match

## 6. Installation

Install dependencies:

npm install

Start the application:

npm run dev

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

## 7. Environment Variables

Create a .env file in the project root.

TMDB_API_KEY=your_tmdb_api_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
CLIENT_URL=http://localhost:5173

Never share API keys publicly.

## 8. Project Objective

The objective of CineStream is to provide a simple,
interactive and user-friendly movie discovery experience
with AI-powered personalized recommendations.