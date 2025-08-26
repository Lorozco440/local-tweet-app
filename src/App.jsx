import React, { useState, useEffect } from 'react';
import CreateTweetForm from './components/CreateTweetForm';
import TweetList from './components/TweetList';
import UserSelector from './components/UserSelector';
import userAvatar from './avatar.png';
import zacapaImage from './Zacapa.png';

// En App.jsx, antes de `function App() {`

const initialTweets = [
  {
    id: 1,
    user: { name: 'Juan Pérez', username: 'juanperez', avatar: 'https://i.pravatar.cc/150?u=juanperez' },
    content: '¡Hola a todos! Este es mi primer tuit. 🚀',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    likes: 15,
    retweets: 5,
  },
  {
    id: 2,
    user: { name: 'Ana Gómez', username: 'anagomez', avatar: 'https://i.pravatar.cc/150?u=anagomez' },
    content: 'Aprendiendo React, ¡es increíble!',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    likes: 42,
    retweets: 12
  }
];
// --- Mock Data ---
const users = [
  {
    name: 'Usuario de Prueba',
    username: 'usuarioprueba',
    avatar: userAvatar,
  },
  {
    name: 'Juanito',
    username: 'juanito',
    avatar: 'https://i.pravatar.cc/150?u=juanito', // Using a placeholder for the second user
  },
  {
    name: 'María',
    username: 'maria',
    avatar: 'https://i.pravatar.cc/150?u=maria', // Using a placeholder for the third user
  },
];

function App() {
 // CORRECTO: Un estado se define completamente...
  const [tweets, setTweets] = useState(() => {
    const savedTweets = JSON.parse(localStorage.getItem('tweets')) || [];
    const savedTweetIds = new Set(savedTweets.map(t => t.id));
    const uniqueInitialTweets = initialTweets.filter(t => !savedTweetIds.has(t.id));
    return [...savedTweets, ...uniqueInitialTweets];
  });

  // ...y luego se define el siguiente.
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : users[0];
  });
  useEffect(() => {
    localStorage.setItem('tweets', JSON.stringify(tweets));
  }, [tweets]);

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  const handleCreateTweet = (content, image) => {
    const newTweet = {
      id: Date.now(),
      user: currentUser,
      content,
      image,
      timestamp: new Date().toISOString(),
      likes: 0,
      retweets: 0,
    };
    setTweets([newTweet, ...tweets]);
  };

  const handleDeleteTweet = (id) => {
    setTweets(tweets.filter((tweet) => tweet.id !== id));
  };

  const handleLikeTweet = (id) => {
    setTweets(
      tweets.map((tweet) =>
        tweet.id === id ? { ...tweet, likes: tweet.likes + 1 } : tweet
      )
    );
  };

  const handleUpdateTweet = (id, newContent) => {
    setTweets(
      tweets.map((tweet) =>
        tweet.id === id ? { ...tweet, content: newContent } : tweet
      )
    );
  };

  const handleRetweet = (originalTweet) => {
    const retweet = {
      ...originalTweet,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      user: currentUser,
      retweetOf: originalTweet.user,
      likes: 0,
    };

    const updatedTweets = tweets.map(t =>
      t.id === originalTweet.id ? { ...t, retweets: t.retweets + 1 } : t
    );

    setTweets([retweet, ...updatedTweets]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto max-w-2xl">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-500">Twitter Local</h1>
          <UserSelector 
            users={users} 
            currentUser={currentUser} 
            onSelectUser={setCurrentUser} 
          />
        </header>
        <main>
          <CreateTweetForm onCreateTweet={handleCreateTweet} currentUser={currentUser} />
          <TweetList 
            tweets={tweets} 
            onDeleteTweet={handleDeleteTweet} 
            onLikeTweet={handleLikeTweet} 
            onUpdateTweet={handleUpdateTweet}
            onRetweet={handleRetweet}
            currentUser={currentUser}
          />
        </main>
      </div>
    </div>
  );
}

export default App;