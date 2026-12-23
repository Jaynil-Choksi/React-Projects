# React Celebration App

A simple React and Vite welcome page that updates the page title and launches a confetti celebration when the **Celebrate** button is selected.

The interface combines a welcome heading, a layered hero graphic, and React and Vite logos. It is built with React 19 and uses `canvas-confetti` for the animation.

## Features

- Interactive **Celebrate** button
- Dynamic browser and on-page title updates
- Confetti particle animation
- React 19 component structure
- Vite development server with hot module replacement
- ESLint configuration

## Tech Stack

- React
- React DOM
- Vite
- JavaScript (JSX)
- CSS
- `canvas-confetti`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

From the project directory:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## Project Structure

```text
src/
├── App.jsx       # Main welcome page and celebration interaction
├── App.css       # Component and layout styles
├── index.css     # Global styles
├── main.jsx      # React application entry point
└── assets/       # Images and logos used by the interface
```
