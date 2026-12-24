import { Link } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';

const ProfileCard = ({ user }) => {
  const { followedUserIds, toggleFollow, posts } = useSocial();

  const { id, firstName, lastName, username, image, company, address } = user;
  const isFollowing = followedUserIds.includes(id);
  const postCount = posts.filter((post) => post.userId === id).length;

  return (
    <article className="card profile-card">
      <div className="profile-card-top">
        <img
          src={image}
          alt={`${firstName} ${lastName}`}
          className="avatar avatar-md"
        />
        <div className="profile-info">
          <Link to={`/profile/${id}`} className="profile-name-link">
            <h3>
              {firstName} {lastName}
            </h3>
          </Link>
          <p className="author-handle">@{username}</p>
          <p className="profile-meta">
            {company?.title || 'Creator'} • {address?.city || 'Global'}
          </p>
        </div>
      </div>

      <div className="profile-card-footer">
        <span className="post-count-pill">{postCount} posts</span>
        <div className="profile-card-buttons">
          <Link to={`/profile/${id}`} className="btn btn-ghost btn-sm">
            View Profile
          </Link>
          <button
            type="button"
            className={`btn btn-sm ${
              isFollowing ? 'btn-secondary' : 'btn-primary'
            }`}
            onClick={() => toggleFollow(id)}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProfileCard;
