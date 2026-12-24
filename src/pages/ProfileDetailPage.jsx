import { Link, useParams } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { ErrorBanner, LoadingSpinner } from '../components/StatusMessage';
import { useSocial } from '../context/SocialContext';

const ProfileDetailPage = () => {
  const { userId } = useParams();
  const {
    getUserById,
    posts,
    followedUserIds,
    toggleFollow,
    loading,
    error,
    retryFetch,
  } = useSocial();

  if (loading) {
    return <LoadingSpinner message="Loading profile details..." />;
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={retryFetch} />;
  }

  const user = getUserById(userId);

  if (!user) {
    return (
      <div className="page-container">
        <div className="card empty-state">
          <h2>Profile Not Found</h2>
          <p className="muted-text">
            The user profile you are looking for does not exist.
          </p>
          <Link to="/explore" className="btn btn-primary btn-sm">
            Back to Profiles
          </Link>
        </div>
      </div>
    );
  }

  const {
    id,
    firstName,
    lastName,
    username,
    email,
    image,
    company,
    address,
    university,
  } = user;

  const isFollowing = followedUserIds.includes(id);
  const userPosts = posts.filter((post) => post.userId === id);

  return (
    <div className="page-container">
      <div className="breadcrumb">
        <Link to="/explore">← Back to Profiles</Link>
      </div>

      <section className="card profile-hero">
        <img
          src={image}
          alt={`${firstName} ${lastName}`}
          className="avatar avatar-lg"
        />

        <div className="profile-hero-info">
          <div className="profile-hero-top">
            <div>
              <h1>
                {firstName} {lastName}
              </h1>
              <p className="author-handle">@{username}</p>
            </div>
            <button
              type="button"
              className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleFollow(id)}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>

          <div className="profile-details-grid">
            <span>💼 {company?.title || 'Creator'} at {company?.name || 'PulseSocial'}</span>
            <span>📍 {address?.city || 'Remote'}, {address?.state || ''}</span>
            <span>🎓 {university || 'Independent Learner'}</span>
            <span>✉️ {email}</span>
          </div>

          <div className="profile-stats">
            <div>
              <strong>{userPosts.length}</strong>
              <span>Posts</span>
            </div>
            <div>
              <strong>{120 + id * 7 + (isFollowing ? 1 : 0)}</strong>
              <span>Followers</span>
            </div>
            <div>
              <strong>{45 + (id % 10)}</strong>
              <span>Following</span>
            </div>
          </div>
        </div>
      </section>

      <h2 className="section-title">
        Posts by {firstName} ({userPosts.length})
      </h2>

      {userPosts.length === 0 ? (
        <div className="card empty-state">
          <p className="muted-text">This user has not published any posts yet.</p>
        </div>
      ) : (
        <div className="posts-grid">
          {userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfileDetailPage;
