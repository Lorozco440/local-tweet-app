import React from 'react';
import Tweet from './Tweet';

const TweetList = ({ 
  tweets, 
  onDeleteTweet, 
  onLikeTweet, 
  onUpdateTweet,
  onRetweet,
  currentUser 
}) => {
  return (
    <div className="bg-white">
      {tweets.map(tweet => (
        <Tweet
          // 👇 ¡ESTA LÍNEA ES LA MÁS IMPORTANTE! 👇
          key={tweet.id} 
          tweet={tweet}
          currentUser={currentUser}
          onDelete={onDeleteTweet}
          onLike={onLikeTweet}
          onUpdate={onUpdateTweet}
          onRetweet={onRetweet}
        />
      ))}
    </div>
  );
};

export default TweetList;