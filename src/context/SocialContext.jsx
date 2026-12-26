import { createContext, useContext, useEffect, useState } from 'react';

const SocialContext = createContext(null);

const API_BASE = 'https://dummyjson.com';
const FALLBACK_API = 'https://jsonplaceholder.typicode.com';

const PAKISTANI_PROFILES = [
  { firstName: 'Ather', lastName: 'Ali', username: 'ather_ali', city: 'Lahore', state: 'Punjab', university: 'FAST-NUCES Lahore', role: 'Frontend Developer', company: 'Systems Limited' },
  { firstName: 'Muhammad', lastName: 'Saad', username: 'm_saad', city: 'Karachi', state: 'Sindh', university: 'FAST-NUCES Karachi', role: 'Full-Stack Engineer', company: '10Pearls' },
  { firstName: 'Muzamil', lastName: 'Malik', username: 'muzamil_malik', city: 'Islamabad', state: 'ICT', university: 'NUST Islamabad', role: 'UI/UX Designer', company: 'Arbisoft' },
  { firstName: 'Ayesha', lastName: 'Khan', username: 'ayesha_khan', city: 'Lahore', state: 'Punjab', university: 'LUMS Lahore', role: 'Product Designer', company: 'Netsol Technologies' },
  { firstName: 'Hamza', lastName: 'Tariq', username: 'hamza_tariq', city: 'Rawalpindi', state: 'Punjab', university: 'COMSATS Islamabad', role: 'Software Engineer', company: 'Tkxel' },
  { firstName: 'Fatima', lastName: 'Zahra', username: 'fatima_zahra', city: 'Karachi', state: 'Sindh', university: 'IBA Karachi', role: 'Data Analyst', company: 'Folio3' },
  { firstName: 'Usman', lastName: 'Sheikh', username: 'usman_sheikh', city: 'Faisalabad', state: 'Punjab', university: 'UET Lahore', role: 'Backend Developer', company: 'Devsinc' },
  { firstName: 'Zainab', lastName: 'Malik', username: 'zainab_malik', city: 'Multan', state: 'Punjab', university: 'BZU Multan', role: 'Content Creator', company: 'Contour Software' },
  { firstName: 'Bilal', lastName: 'Raza', username: 'bilal_raza', city: 'Peshawar', state: 'KPK', university: 'UET Peshawar', role: 'Mobile App Developer', company: 'VentureDive' },
  { firstName: 'Hira', lastName: 'Noor', username: 'hira_noor', city: 'Islamabad', state: 'ICT', university: 'Quaid-i-Azam University', role: 'Tech Blogger', company: 'SadaPay Tech' },
  { firstName: 'Omar', lastName: 'Farooq', username: 'omar_farooq', city: 'Sialkot', state: 'Punjab', university: 'University of the Punjab', role: 'DevOps Engineer', company: 'Bazaar Technologies' },
  { firstName: 'Sana', lastName: 'Javed', username: 'sana_javed', city: 'Quetta', state: 'Balochistan', university: 'BUITEMS Quetta', role: 'QA Engineer', company: 'Ibex Pakistan' },
  { firstName: 'Daniyal', lastName: 'Siddiqui', username: 'daniyal_sid', city: 'Hyderabad', state: 'Sindh', university: 'MUET Jamshoro', role: 'React Developer', company: 'Gaditek' },
  { firstName: 'Maham', lastName: 'Qureshi', username: 'maham_qureshi', city: 'Lahore', state: 'Punjab', university: 'ITU Lahore', role: 'Digital Strategist', company: 'CureMD' },
  { firstName: 'Talha', lastName: 'Mehmood', username: 'talha_mehmood', city: 'Gujranwala', state: 'Punjab', university: 'GIKI Topi', role: 'Cloud Architect', company: 'NorthBay Solutions' },
  { firstName: 'Areeba', lastName: 'Hassan', username: 'areeba_hassan', city: 'Karachi', state: 'Sindh', university: 'NED University', role: 'AI Enthusiast', company: 'NayaPay Tech' },
];

const localizeUserToPakistani = (user, index) => {
  const preset = PAKISTANI_PROFILES[index % PAKISTANI_PROFILES.length];
  const suffix = index >= PAKISTANI_PROFILES.length ? `${Math.floor(index / PAKISTANI_PROFILES.length) + 1}` : '';
  const username = `${preset.username}${suffix}`;

  return {
    ...user,
    firstName: preset.firstName,
    lastName: preset.lastName,
    username,
    email: `${username}@pulsesocial.pk`,
    company: {
      ...user.company,
      title: preset.role,
      name: preset.company,
    },
    address: {
      ...user.address,
      city: preset.city,
      state: preset.state,
    },
    university: preset.university,
  };
};

const fetchFromFallback = async () => {
  const [postsRes, usersRes, commentsRes] = await Promise.all([
    fetch(`${FALLBACK_API}/posts?_limit=20`),
    fetch(`${FALLBACK_API}/users`),
    fetch(`${FALLBACK_API}/comments?_limit=60`),
  ]);

  if (!postsRes.ok || !usersRes.ok || !commentsRes.ok) {
    throw new Error('Failed to load data from both primary and fallback APIs.');
  }

  const [rawPosts, rawUsers, rawComments] = await Promise.all([
    postsRes.json(),
    usersRes.json(),
    commentsRes.json(),
  ]);

  const mappedUsers = rawUsers.map((u) => {
    const [firstName, ...rest] = (u.name || 'Member').split(' ');
    return {
      id: u.id,
      firstName,
      lastName: rest.join(' ') || '',
      username: u.username,
      email: u.email,
      image: `https://api.dicebear.com/9.x/avataaars/svg?seed=${u.username}`,
      company: { title: u.company?.bs || 'Creator', name: u.company?.name || 'PulseSocial' },
      address: { city: u.address?.city || 'Global', state: '' },
      university: 'Community Member',
    };
  });

  const mappedPosts = rawPosts.map((p) => ({
    id: p.id,
    title: p.title,
    body: p.body,
    tags: ['community', 'react'],
    reactions: { likes: (p.id * 7) % 95 + 5, dislikes: 0 },
    views: (p.id * 43) % 500 + 50,
    userId: p.userId,
  }));

  const mappedComments = rawComments.map((c) => ({
    id: c.id,
    body: c.body,
    postId: c.postId,
    user: {
      id: c.id,
      username: c.email ? c.email.split('@')[0].toLowerCase() : 'member',
      fullName: c.name || 'Member',
    },
  }));

  return { posts: mappedPosts, users: mappedUsers, comments: mappedComments };
};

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
      let loadedPosts = [];
      let loadedUsers = [];
      let loadedComments = [];

      try {
        const [postsRes, usersRes, commentsRes] = await Promise.all([
          fetch(`${API_BASE}/posts?limit=20`),
          fetch(`${API_BASE}/users?limit=0`),
          fetch(`${API_BASE}/comments?limit=60`),
        ]);

        if (!postsRes.ok || !usersRes.ok || !commentsRes.ok) {
          throw new Error('Primary API error');
        }

        const [postsData, usersData, commentsData] = await Promise.all([
          postsRes.json(),
          usersRes.json(),
          commentsRes.json(),
        ]);

        loadedPosts = postsData.posts || [];
        loadedUsers = usersData.users || [];
        loadedComments = commentsData.comments || [];
      } catch {
        const fallback = await fetchFromFallback();
        loadedPosts = fallback.posts;
        loadedUsers = fallback.users;
        loadedComments = fallback.comments;
      }

      const localizedUsers = loadedUsers.map((user, index) =>
        localizeUserToPakistani(user, index)
      );

      const localizedComments = loadedComments.map((comment, index) => {
        const preset = PAKISTANI_PROFILES[index % PAKISTANI_PROFILES.length];
        return {
          ...comment,
          user: {
            ...comment.user,
            username: preset.username,
            fullName: `${preset.firstName} ${preset.lastName}`,
          },
        };
      });

      setPosts(loadedPosts);
      setUsers(localizedUsers);

      // Group comments by postId using spread operator & destructuring
      const groupedComments = localizedComments.reduce(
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
