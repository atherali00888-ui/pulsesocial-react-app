import { useState } from 'react';
import CreatePostForm from '../components/CreatePostForm';
import PostCard from '../components/PostCard';
import { ErrorBanner, LoadingSpinner } from '../components/StatusMessage';
import { useSocial } from '../context/SocialContext';

const FeedPage = () => {
  const {
    posts,
    likedPostIds,
    bookmarkedPostIds,
    followedUserIds,
    loading,
    error,
    retryFetch,
  } = useSocial();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');

  if (loading) {
    return <LoadingSpinner message="Loading posts and community feed..." />;
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={retryFetch} />;
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.body.toLowerCase().includes(normalizedQuery) ||
      post.tags?.some((tag) => tag.toLowerCase().includes(normalizedQuery));

    const matchesTag =
      !selectedTag || post.tags?.includes(selectedTag);

    if (!matchesSearch || !matchesTag) return false;

    if (activeFilter === 'liked') return likedPostIds.includes(post.id);
    if (activeFilter === 'saved') return bookmarkedPostIds.includes(post.id);
    if (activeFilter === 'following') return followedUserIds.includes(post.userId);
    return true;
  });

  const handleTagClick = (tag) => {
    setSelectedTag((prev) => (prev === tag ? '' : tag));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Community Feed</h1>
          <p className="muted-text">
            Explore trending posts, share updates, and join the conversation.
          </p>
        </div>
      </div>

      <CreatePostForm />

      <section className="card filter-bar" aria-label="Filter posts">
        <input
          type="search"
          className="search-input"
          placeholder="Search posts by title, content, or #tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-tabs">
          {[
            { id: 'all', label: 'All Posts' },
            { id: 'following', label: 'Following' },
            { id: 'liked', label: `Liked (${likedPostIds.length})` },
            { id: 'saved', label: `Saved (${bookmarkedPostIds.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeFilter === tab.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {selectedTag && (
          <div className="active-tag-bar">
            <span>
              Filtering by tag: <strong>#{selectedTag}</strong>
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setSelectedTag('')}
            >
              Clear
            </button>
          </div>
        )}
      </section>

      {filteredPosts.length === 0 ? (
        <div className="card empty-state">
          <h3>No matching posts found</h3>
          <p className="muted-text">
            Try clearing your search or switching to All Posts.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedTag('');
              setActiveFilter('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onTagClick={handleTagClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedPage;
