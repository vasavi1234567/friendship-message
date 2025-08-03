import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import './FriendshipGreeting.css';

const messages = [
  "Thanks for being the reason I smile a little more every day! 😊",
  "Friendship isn't about who you've known the longest, it's about who walked into your life and never left. 💖",
  "You're not just my friend, you're family I got to choose. 🌟",
  "Cheers to the giggles, the tears, and the beautiful bond we share. 🥂",
  "Good friends are like stars — you don't always see them, but you know they're always there. ✨",
  "Some people make the world special just by being in it. You're one of them. 💫",
  "Your friendship is a beautiful chapter in my life's story. 📖💛",
  "You make everything better by just being you. Never change! 💐",
  "To the one who listens, laughs, and supports me — thank you for being my friend. 🎉",
  "If I had a flower for every time I thought of you, I could walk in a garden forever. 🌸"
];

const FriendshipGreeting = () => {
  const [searchParams] = useSearchParams();
  const urlName = searchParams.get('name');

  const [friendName, setFriendName] = useState('');
  const [greeted, setGreeted] = useState(false);
  const [randomMessage, setRandomMessage] = useState('');
  const { width, height } = useWindowSize();

  useEffect(() => {
    if (urlName) {
      setFriendName(urlName);
      setGreeted(true);
      const message = messages[Math.floor(Math.random() * messages.length)];
      setRandomMessage(message);
    }
  }, [urlName]);

  const handleGreet = () => {
    if (friendName.trim()) {
      const link = `${window.location.origin}/greet?name=${encodeURIComponent(friendName)}`;
      window.open(link, '_blank');
    }
  };

  return (
    <div className="greeting-container">
      {greeted && <Confetti width={width} height={height} />}
      {!greeted ? (
        <div className="greeting-form">
          <h1>🌟 Happy Friendship Day! 🌟</h1>
          <input
            type="text"
            placeholder="Enter your friend's name"
            value={friendName}
            onChange={(e) => setFriendName(e.target.value)}
          />
          <button onClick={handleGreet}>✨ Generate Greeting Link</button>
        </div>
      ) : (
        <div className="greeting-message">
          <h2>Hey {friendName}! 🤗</h2>
          <p>{randomMessage}</p>
        </div>
      )}
    </div>
  );
};

export default FriendshipGreeting;
