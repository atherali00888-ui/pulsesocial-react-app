# PulseSocial — Interactive React Social Media App

A responsive, interactive Social Media web application built with **React**, **React Router**, and **Context API**, powered by the **DummyJSON** public REST API. Users can browse a live community feed, create new posts, like/bookmark posts, add comments, search user profiles, follow/unfollow creators, and toggle between light and dark themes.

---

## Features

- **Community Feed (`/`)**:
  - View posts fetched from DummyJSON (`posts`, `users`, and `comments` endpoints).
  - Create and publish new posts with title, body, and comma-separated tags.
  - Search posts by keyword or filter by **All Posts**, **Following**, **Liked**, **Saved**, or clickable `#tags`.
  - Like/unlike posts, bookmark/save posts, and expand inline comments to read or add replies.
- **Discover Profiles (`/explore`)**:
  - Browse all community members with avatars, roles, locations, and post counts.
  - Real-time search by name, `@username`, job title, or city.
  - Filter between **All Members** and **Following**, and follow/unfollow users.
- **Profile Detail Page (`/profile/:userId`)**:
  - View a user's full profile details (role, company, city, university, email), follower/following stats, and all posts authored by that user.
- **Light & Dark Theme**:
  - Instant theme switcher in the navigation bar.

---

## Concepts Implemented

- **JavaScript (ES6+)**:
  - Functions & arrow functions
  - Arrays & objects
  - `map()`, `filter()`, and `find()` array methods
  - Object & array destructuring
  - Spread operator (`...`) for immutable state updates
- **React**:
  - JSX & reusable functional components (`Navbar`, `PostCard`, `CreatePostForm`, `ProfileCard`, `CommentSection`, `StatusMessage`)
  - Props, `useState`, lists with unique `key` props, and conditional rendering
  - Controlled form inputs & event handling (`onSubmit`, `onChange`, `onClick`)
  - `useEffect` for asynchronous API fetching with `loading` and `error` state handling + retry support
- **Navigation & Shared State**:
  - `react-router-dom` (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`)
  - React Context API (`SocialContext` + `useSocial` hook)
- **Design**:
  - Responsive CSS with CSS custom properties (variables), Flexbox, CSS Grid, and mobile breakpoints.

---

## Public API Used

- **DummyJSON API** (`https://dummyjson.com`):
  - `GET https://dummyjson.com/posts?limit=20`
  - `GET https://dummyjson.com/users?limit=30`
  - `GET https://dummyjson.com/comments?limit=60`

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js (v18+ recommended) and npm

### Installation & Running

```bash
# 1. Navigate to the project folder
cd social-media-react-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173/`).

### Production Build

```bash
npm run build
```

---

## Deployment

This project includes `vercel.json` and `public/_redirects` so React Router client-side routes work out of the box on **Vercel** and **Netlify**.

- **Vercel**: Import the GitHub repository in [Vercel](https://vercel.com/) and deploy (Framework Preset: Vite, Build Command: `npm run build`, Output Directory: `dist`).
- **Netlify**: Import the GitHub repository in [Netlify](https://www.netlify.com/) (Build Command: `npm run build`, Publish Directory: `dist`).
