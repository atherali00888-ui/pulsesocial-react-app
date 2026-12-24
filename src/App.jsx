import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { SocialProvider } from './context/SocialContext';
import FeedPage from './pages/FeedPage';
import ProfileDetailPage from './pages/ProfileDetailPage';
import ProfilesPage from './pages/ProfilesPage';

function App() {
  return (
    <SocialProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<FeedPage />} />
              <Route path="/explore" element={<ProfilesPage />} />
              <Route path="/profile/:userId" element={<ProfileDetailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>
              PulseSocial • Built with React, React Router &amp; Context API
            </p>
          </footer>
        </div>
      </BrowserRouter>
    </SocialProvider>
  );
}

export default App;
