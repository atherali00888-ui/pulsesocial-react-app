import { useState } from 'react';
import { useSocial } from '../context/SocialContext';

const CommentSection = ({ postId }) => {
  const { commentsByPost, addComment } = useSocial();
  const [commentText, setCommentText] = useState('');

  const comments = commentsByPost[postId] || [];

  const handleCommentSubmit = (event) => {
    event.preventDefault();
    if (!commentText.trim()) return;
    addComment(postId, commentText);
    setCommentText('');
  };

  return (
    <div className="comments-section">
      <form onSubmit={handleCommentSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Write a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          aria-label="Write a comment"
        />
        <button type="submit" className="btn btn-secondary btn-sm">
          Reply
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="muted-text">No comments yet. Be the first to reply!</p>
      ) : (
        <ul className="comments-list">
          {comments.map((comment) => {
            const { id, body, user } = comment;
            return (
              <li key={id} className="comment-item">
                <span className="comment-author">
                  @{user?.username || 'member'}
                </span>
                <span className="comment-body">{body}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CommentSection;
