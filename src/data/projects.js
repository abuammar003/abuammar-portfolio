import bazaar from '../assets/optimized/bazaar.webp'
import amura from '../assets/optimized/amura.webp'
import movieradar from '../assets/optimized/movieradar.webp'
import tictactoe from '../assets/optimized/tictactoe.webp'

export const projects = [
  {
    category: 'Full stack · MERN', title: 'Bazaar', image: bazaar, imageAlt: 'Bazaar e-commerce home page',
    description: 'An e-commerce web app with a React.js frontend, a Node.js and Express.js REST API, and a MongoDB product database.',
    points: ['Product browsing, filtering and product details', 'Cart management with quantity updates', 'Dynamic price calculations'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    live: 'https://bazaar-store.netlify.app/', github: 'https://github.com/abuammar003/e-commerce.app',
  },
  {
    category: 'AI app · Groq API', title: 'Amura.ai', image: amura, imageAlt: 'Amura.ai chat interface',
    description: 'An AI-powered chat application built with React.js and the Groq API, with dynamic message rendering and a responsive interface.',
    points: ['Chat history and unique conversations', 'Local storage keeps chats after a reload', 'Interactive chat experience'],
    tech: ['React.js', 'Groq API', 'Local storage'],
    live: 'https://amura-ai.netlify.app/', github: 'https://github.com/abuammar003/amura.ai',
  },
  {
    category: 'API app · TMDB', title: 'MovieRadar', image: movieradar, imageAlt: 'MovieRadar trending movies',
    description: 'A responsive movie information web app built with React.js and the TMDB API, with search and movie discovery.',
    points: ['Search, trending movies and detail pages', 'Favorites with Context API state management', 'Local storage persistence'],
    tech: ['React.js', 'TMDB API', 'Context API', 'Local storage'],
    live: 'https://movieradar-info.vercel.app/', github: 'https://github.com/abuammar003/MovieRadar',
  },
]

export const smallProject = {
  title: 'Tic-Tac-Toe', image: tictactoe, imageAlt: 'Tic-Tac-Toe game',
  description: 'Play a friend or the computer, with live score tracking and custom CSS. Game logic written from scratch in React.js.',
  live: 'https://tic-tac-toe-game-abuammar.vercel.app/', github: 'https://github.com/abuammar003/reactTicTacToeApp',
}
