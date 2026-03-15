# Movie Finder

A modern, responsive web application for discovering movies using the TMDB (The Movie Database) API. Built with React, Vite, and Tailwind CSS.

## Features

- **Search movies** by title
- **Browse results** in an elegant grid layout
- **View ratings** and release dates
- **Fully responsive** design (mobile, tablet, desktop)
- **Modern dark theme** with hover effects
- **Fast loading** with Vite
- **Movie posters** with fallback for missing images
- **Movie descriptions** on hover (desktop)

## Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **API Client:** Axios
- **Icons:** Lucide React
- **Linting:** ESLint

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/))

## Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/marek-milacek/Movie_browser.git
    cd movie-finder
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Set up environment variables**
    - Create a `.env.local` file in the root directory
    - Add your TMDB API key:
        ```
        VITE_TMDB_KEY=your_api_key_here
        ```

4. **Start the development server**
    ```bash
    npm run dev
    ```
    The app will open at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
movie-finder/
├── src/
│   ├── App.jsx           # Main component with search logic
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── eslint.config.js      # ESLint rules
└── index.html            # HTML template
```

## How to Use

1. Enter a movie title in the search box
2. Click the search button or press Enter
3. Browse the results displayed in the grid
4. Hover over a movie card to see the full description (on desktop)

## Configuration

The app uses environment variables for sensitive data. Make sure to:

- Never commit `.env.local` to version control
- Add `.env.local` to your `.gitignore`

## API Reference

This project uses the TMDB API:

- Endpoint: Movie Search - `/search/movie`
- Documentation: [TMDB API Docs](https://www.themoviedb.org/settings/api)

## Deployment

This app can be deployed to services like:

- **Vercel** - Recommended for Vite projects
- **Netlify**
- **GitHub Pages**

After building (`npm run build`), the `dist` folder contains production-ready files.

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork, submit issues, and create pull requests!
