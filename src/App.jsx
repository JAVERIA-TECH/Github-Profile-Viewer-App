import React, { useState, useEffect } from 'react';
const User = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx={12} cy={7} r={4} />
  </svg>
);
const Globe = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx={12} cy={12} r={10} />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);
const Users = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx={9} cy={7} r={4} />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const ProfileCard = ({ user }) => (
  <div className="p-6 rounded-xl shadow-lg border-2 flex flex-col items-center text-center transition-transform hover:scale-105 duration-300 bg-gradient-to-br from-[var(--color-tea-pink)] to-[var(--color-orange-500)] border-[var(--color-falsa)]">
    <img
      src={user.avatar_url || 'https://placehold.co/100x100'}
      alt={`${user.login}'s avatar`}
      className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-[var(--color-falsa)]"
    />
    <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-brown-900)] mb-1">{user.name || user.login}</h2>
    <p className="text-sm text-gray-600 mb-4">{user.login}</p>
    {user.bio && <p className="text-gray-700 text-sm italic mb-4 max-w-xs">{user.bio}</p>}
    <div className="flex justify-center space-x-6 text-[var(--color-brown-700)] mt-auto">
      <div className="flex items-center space-x-1">
        <Users className="w-4 h-4 text-[var(--color-pista-500)]" />
        <span className="text-sm font-medium">{user.followers} Followers</span>
      </div>
      <div className="flex items-center space-x-1">
        <User className="w-4 h-4 text-[var(--color-peach-500)]" />
        <span className="text-sm font-medium">{user.following} Following</span>
      </div>
      {user.blog && (
        <a href={user.blog} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-[var(--color-orange)] hover:underline">
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">Website</span>
        </a>
      )}
    </div>
  </div>
);
const ProfileFetcher = ({ username }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) {
      setUser(null);
      setError(null);
      return;
    }
    const fetchProfile = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) {
          throw new Error('User not found or API error');
        }
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        setError(err.message);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [username]);
  return (
    <div className="bg-[var(--color-peach-50)] p-6 rounded-2xl shadow-inner border border-[var(--color-brown-200)] h-full flex flex-col items-center">
      <h3 className="text-lg font-semibold text-[var(--color-brown-700)] mb-4">Profile</h3>
      {isLoading && <p className="text-[var(--color-brown-500)]">Loading profile...</p>}
      {error && <p className="text-[var(--color-red)]">Error: {error}</p>}
      {user && <ProfileCard user={user} />}
      {!user && !isLoading && !error && <p className="text-center text-[var(--color-brown-500)]">Enter a username above to load a profile.</p>}
    </div>
  );
};
const App = () => {
  const [username, setUsername] = useState('');
  const [currentUsername, setCurrentUsername] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentUsername(username);
  };
  return (
    <div className="bg-gradient-to-br from-[var(--color-falsa)] to-[var(--color-brown-900)] font-sans text-white min-h-screen p-4 sm:p-8 flex flex-col items-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        :root {
          --color-black: #000000;
          --color-brown: #5C4033;
          --color-peach: #FFE5B4;
          --color-pista: #93C47D;
          --color-yellow: #FFD700;
          --color-red: #FF0000;
          --color-white: #FFFFFF;
          --color-green: #008000;
          --color-orange: #FFA500;
          --color-tea-pink: #F8C2C9;
          --color-falsa: #8B008B;
          --color-lime: #00FF00;
          --color-brown-900: #2F1B08;
          --color-brown-700: #4A301D;
          --color-brown-500: #7B5F4A;
          --color-brown-200: #B29B87;
          --color-pista-500: #93C47D;
          --color-peach-50: #FFF0E9;
          --color-peach-500: #FFA07A;
          --color-orange-500: #FF9900;
        }

        body {
          font-family: 'Inter', sans-serif;
        }

        .shadow-falsa {
            box-shadow: 0 4px 6px rgba(139, 0, 139, 0.4), 0 1px 3px rgba(139, 0, 139, 0.2);
        }
      `}</style>
      <script src="https://cdn.tailwindcss.com"></script>
      <div className="w-full max-w-xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-white">
          GitHub Profile Viewer
        </h1>
        <p className="text-[var(--color-tea-pink)] mb-8">
          A new design with a warm, artistic color palette.
        </p>
        <form onSubmit={handleSearch} className="flex justify-center mb-10">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter a GitHub username"
            className="w-full px-4 py-2 border-2 border-[var(--color-brown-700)] rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-pista-500)] text-[var(--color-brown-900)] transition-shadow"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-[var(--color-pista-500)] text-[var(--color-brown-900)] font-medium rounded-r-lg hover:bg-[var(--color-green)] transition-colors shadow-falsa"
          >
            Search
          </button>
        </form>
        <ProfileFetcher username={currentUsername} />
      </div>
    </div>
  );
};
export default App;