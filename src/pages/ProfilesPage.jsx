import { useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import { ErrorBanner, LoadingSpinner } from '../components/StatusMessage';
import { useSocial } from '../context/SocialContext';

const ProfilesPage = () => {
  const { users, followedUserIds, loading, error, retryFetch } = useSocial();
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyFollowing, setOnlyFollowing] = useState(false);

  if (loading) {
    return <LoadingSpinner message="Loading member profiles..." />;
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={retryFetch} />;
  }

  const query = searchTerm.trim().toLowerCase();

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const matchesQuery =
      !query ||
      fullName.includes(query) ||
      user.username.toLowerCase().includes(query) ||
      (user.company?.title || '').toLowerCase().includes(query) ||
      (user.address?.city || '').toLowerCase().includes(query);

    if (!matchesQuery) return false;
    if (onlyFollowing) return followedUserIds.includes(user.id);
    return true;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Discover People</h1>
          <p className="muted-text">
            Search creators by name, @username, role, or city.
          </p>
        </div>
      </div>

      <section className="card filter-bar" aria-label="Search profiles">
        <input
          type="search"
          className="search-input"
          placeholder="Search profiles by name, @username, role, or city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="filter-tabs">
          <button
            type="button"
            className={`tab-btn ${!onlyFollowing ? 'active' : ''}`}
            onClick={() => setOnlyFollowing(false)}
          >
            All Members ({users.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${onlyFollowing ? 'active' : ''}`}
            onClick={() => setOnlyFollowing(true)}
          >
            Following ({followedUserIds.length})
          </button>
        </div>
      </section>

      {filteredUsers.length === 0 ? (
        <div className="card empty-state">
          <h3>No profiles match "{searchTerm}"</h3>
          <p className="muted-text">Try searching with a different keyword.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearchTerm('');
              setOnlyFollowing(false);
            }}
          >
            Show All Profiles
          </button>
        </div>
      ) : (
        <div className="profiles-grid">
          {filteredUsers.map((user) => (
            <ProfileCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilesPage;
