import { createContext, useContext, useEffect, useState } from 'react';

const SocialContext = createContext(null);

const API_BASE = 'https://dummyjson.com';

export const SocialProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [commentsByPost, setCommentsByPost] = useState({});
  const [likedPostIds, setLikedPostIds] = useState([]);
  const [bookmarkedPostIds, setBookmarkedPostIds] = useState([]);
  const [followedUserIds, setFollowedUserIds] = useState([1, 2]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const fetchSocialData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [postsRes, usersRes, commentsRes] = await Promise.all([
        fetch(`${API_BASE}/posts?limit=20`),
        fetch(`${API_BASE}/users?limit=30`),
        fetch(`${API_BASE}/comments?limit=60`),
      ]);

      if (!postsRes.ok || !usersRes.ok || !commentsRes.ok) {
        throw new Error('Failed to load data from the social media API.');
      }

      const [postsData, usersData, commentsData] = await Promise.all([
        postsRes.json(),
        usersRes.json(),
        commentsRes.json(),
      ]);

      setPosts(postsData.posts || []);
      setUsers(usersData.users || []);

      // Group comments by postId using spread operator & destructuring
      const groupedComments = (commentsData.comments || []).reduce(
        (acc, comment) => {
          const { postId } = comment;
          const existing = acc[postId] || [];
          return {
            ...acc,
            [postId]: [...existing, comment],
          };
        },
        {}
      );

      setCommentsByPost(groupedComments);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSocialData();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const toggleLike = (postId) => {
    const alreadyLiked = likedPostIds.includes(postId);

    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;
        const currentLikes = post.reactions?.likes ?? 0;
        return {
          ...post,
          reactions: {
            ...post.reactions,
            likes: alreadyLiked ? Math.max(0, currentLikes - 1) : currentLikes + 1,
          },
        };
      })
    );
  };

  const toggleBookmark = (postId) => {
    setBookmarkedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const toggleFollow = (userId) => {
    setFollowedUserIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const addPost = ({ title, body, tags }) => {
    const parsedTags = tags
      .split(',')
      .map((tag) => tag.trim().toLowerCase())
      .filter((tag) => tag.length > 0);

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim(),
      tags: parsedTags.length > 0 ? parsedTags : ['community'],
      reactions: { likes: 1, dislikes: 0 },
      views: 1,
      userId: users[0]?.id || 1,
      isLocal: true,
    };

    setPosts((prev) => [newPost, ...prev]);
    setLikedPostIds((prev) => [...prev, newPost.id]);
  };

  const addComment = (postId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const currentUser = users[0];
    const newComment = {
      id: Date.now(),
      body: trimmed,
      postId,
      user: {
        id: currentUser?.id || 1,
        username: currentUser?.username || 'you',
        fullName: currentUser
          ? `${currentUser.firstName} ${currentUser.lastName}`
          : 'You',
      },
    };

    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment],
    }));
  };

  const getUserById = (userId) =>
    users.find((user) => user.id === Number(userId));

  const value = {
    posts,
    users,
    commentsByPost,
    likedPostIds,
    bookmarkedPostIds,
    followedUserIds,
    loading,
    error,
    darkMode,
    toggleDarkMode,
    toggleLike,
    toggleBookmark,
    toggleFollow,
    addPost,
    addComment,
    getUserById,
    retryFetch: fetchSocialData,
  };

  return (
    <SocialContext.Provider value={value}>{children}</SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within a SocialProvider');
  }
  return context;
};
