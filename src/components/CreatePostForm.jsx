import { useState } from 'react';
import { useSocial } from '../context/SocialContext';

const CreatePostForm = () => {
  const { addPost } = useSocial();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setFormError('Please enter both a post title and message.');
      return;
    }

    addPost({ title, body, tags });
    setTitle('');
    setBody('');
    setTags('');
    setFormError('');
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <section className="card create-post-card" aria-label="Create a new post">
      <h2 className="card-heading">Share a Post</h2>
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="form-group">
          <label htmlFor="post-title">Post Title</label>
          <input
            id="post-title"
            type="text"
            placeholder="What's on your mind?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="post-body">Content</label>
          <textarea
            id="post-body"
            rows={3}
            placeholder="Write something interesting for the community..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group flex-1">
            <label htmlFor="post-tags">Tags (comma separated)</label>
            <input
              id="post-tags"
              type="text"
              placeholder="react, webdev, design"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary publish-btn">
            Publish Post
          </button>
        </div>

        {formError && <p className="form-feedback error">{formError}</p>}
        {submitted && (
          <p className="form-feedback success">Post published to your feed!</p>
        )}
      </form>
    </section>
  );
};

export default CreatePostForm;
