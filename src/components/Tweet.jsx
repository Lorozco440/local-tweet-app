import React, { useState } from 'react';
import { FaHeart, FaRetweet, FaTrash, FaPencilAlt } from 'react-icons/fa';

// Helper function for relative time
const formatTimeAgo = (dateString) => {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);

  let interval = seconds / 31536000; // years
  if (interval > 1) {
    const years = Math.floor(interval);
    return `hace ${years} ${years === 1 ? 'año' : 'años'}`;
  }
  interval = seconds / 2592000; // months
  if (interval > 1) {
    const months = Math.floor(interval);
    return `hace ${months} ${months === 1 ? 'mes' : 'meses'}`;
  }
  interval = seconds / 86400; // days
  if (interval > 1) {
    const days = Math.floor(interval);
    return `hace ${days} ${days === 1 ? 'día' : 'días'}`;
  }
  interval = seconds / 3600; // hours
  if (interval > 1) {
    const hours = Math.floor(interval);
    return `hace ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
  }
  interval = seconds / 60; // minutes
  if (interval > 1) {
    const minutes = Math.floor(interval);
    return `hace ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
  }
  return "hace unos segundos";
};

const Tweet = ({ tweet, onDelete, onLike, onUpdate, onRetweet, currentUser }) => {
  const { id, user, content, timestamp, likes, retweets, image, retweetOf } = tweet;
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content);

  const handleUpdate = () => {
    if (editedContent.trim()) {
      onUpdate(id, editedContent);
      setIsEditing(false);
    }
  };

  const isRetweet = !!retweetOf;
  const canEdit = !isRetweet && currentUser.username === user.username;
  const canDelete = currentUser.username === user.username;

  return (
    <div className="p-4 border-b border-gray-200">
      {isRetweet && (
        <div className="text-sm text-gray-500 mb-2 flex items-center">
          <FaRetweet className="mr-2" />
          <span>{user.name} retwitteó</span>
        </div>
      )}
      <div className="flex">
        <img src={isRetweet ? retweetOf.avatar : user.avatar} alt={`Avatar de ${isRetweet ? retweetOf.name : user.name}`} className="w-12 h-12 rounded-full mr-4" />
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <span className="font-bold">{isRetweet ? retweetOf.name : user.name}</span>
              <span className="text-gray-500 ml-2">@{isRetweet ? retweetOf.username : user.username}</span>
              <span className="text-gray-500 ml-2">· {formatTimeAgo(timestamp)}</span>
            </div>
            <div className="flex items-center space-x-2">
              {canEdit && (
                <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-blue-500">
                  <FaPencilAlt />
                </button>
              )}
              {canDelete && (
                <button onClick={() => onDelete(id)} className="text-gray-400 hover:text-red-500">
                  <FaTrash />
                </button>
              )}
            </div>
          </div>

          {isEditing ? (
            <div className="mt-2">
              <textarea 
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
              <div className="flex justify-end space-x-2 mt-2">
                <button onClick={() => setIsEditing(false)} className="text-sm text-gray-500">Cancelar</button>
                <button onClick={handleUpdate} className="text-sm text-white bg-blue-500 px-3 py-1 rounded-full">Guardar</button>
              </div>
            </div>
          ) : (
            <div>
              <p className="my-2">{content}</p>
              {image && <img src={image} alt="Tweet image" className="mt-2 rounded-lg max-h-80" />}
            </div>
          )}

          <div className="flex items-center text-gray-500 space-x-8 mt-2">
            <button onClick={() => onLike(id)} className="flex items-center space-x-2 hover:text-red-500">
              <FaHeart /> <span>{likes}</span>
            </button>
            <button onClick={() => onRetweet(tweet)} className="flex items-center space-x-2 hover:text-green-500">
              <FaRetweet /> <span>{retweets}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tweet;