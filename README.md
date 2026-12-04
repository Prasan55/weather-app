# SkyCast – React Weather Dashboard

A responsive client-side weather application built with React, Vite, React Router, Axios, and the Open-Meteo Forecast API.

## Features
- Three client-side routes: Weather (`/`), About (`/about`), and Contact (`/contact`).
- Shared responsive navigation with React Router links.
- Current weather for Kathmandu, London, Tokyo, New York, Sydney, and Paris.
- Weather temperature, humidity, apparent temperature, wind speed, and condition description.
- Asynchronous requests with loading and error states.
- Light/dark theme preference persisted with browser Local Storage.
- Accessible Contact form labels paired with their input controls.

## API choice
This project uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs). The application sends latitude and longitude for the selected city and requests current weather variables. No API key or environment variable is required for this demonstration. Please review Open-Meteo's current usage terms before using the service commercially.

## Requirements
- Node.js 20 or later recommended
- npm
- Internet connection for weather requests and dependency installation

## Setup
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Environment variables
None required. The API endpoint is public and the city coordinates are defined in `src/pages/Home.jsx`.

## Project structure
```text
src/
  components/Navbar.jsx
  context/ThemeContext.jsx
  pages/Home.jsx
  pages/About.jsx
  pages/Contact.jsx
  services/weatherApi.js
  App.jsx
  main.jsx
  styles.css
```

## Notes
- The Contact form is a front-end demonstration and does not submit data to a backend.
- Weather data requires an active internet connection.
- Theme state is initialized from `localStorage` and synchronized when it changes.
