import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';
import CommentSection from './CommentSection';

const PostCard = ({ post, onTagClick }) => {
  const {
    getUserById,
    likedPostIds,
    bookmarkedPostIds,
    commentsByPost,
    toggleLike,
    toggleBookmark,
  } = useSocial();

  const [showComments, setShowComments] = useState(false);

  const { id, title, body, tags = [], reactions, views, userId, isLocal } = post;
  const author = getUserById(userId);
  const isLiked = likedPostIds.includes(id);
  const isBookmarked = bookmarkedPostIds.includes(id);
  const commentCount = (commentsByPost[id] || []).length;

  const authorName = author
    ? `${author.firstName} ${author.lastName}`
    : `User #${userId}`;

  return (
    <article className="card post-card">
      <div className="post-header">
        <Link to={`/profile/${userId}`} className="author-link">
          <img
            src={
              author?.image ||
              `https://api.dicebear.com/9.x/initials/svg?seed=${authorName}`
            }
            alt={authorName}
            className="avatar avatar-sm"
          />
          <div>
            <h3 className="author-name">{authorName}</h3>
            <span className="author-handle">
              @{author?.username || `user${userId}`}
              {isLocal ? ' • Just now' : ''}
            </span>
          </div>
        </Link>

        <span className="views-badge">{views ?? 0} views</span>
      </div>

      <h4 className="post-title">{title}</h4>
      <p className="post-body">{body}</p>

      {tags.length > 0 && (
        <div className="tags-row">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="tag-chip"
              onClick={() => onTagClick && onTagClick(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="post-actions">
        <button
          type="button"
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => toggleLike(id)}
        >
          {isLiked ? '♥' : '♡'} {reactions?.likes ?? 0}
        </button>

        <button
          type="button"
          className="action-btn"
          onClick={() => setShowComments((prev) => !prev)}
        >
          💬 {commentCount} {commentCount === 1 ? 'Comment' : 'Comments'}
        </button>

        <button
          type="button"
          className={`action-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={() => toggleBookmark(id)}
        >
          {isBookmarked ? '🔖 Saved' : '📑 Save'}
        </button>
      </div>

      {showComments && <CommentSection postId={id} />}
    </article>
  );
};

export default PostCard;
