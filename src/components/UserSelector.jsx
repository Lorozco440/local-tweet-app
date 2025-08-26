import React, { useState } from 'react';

const UserSelector = ({ users, currentUser, onSelectUser }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (user) => {
    onSelectUser(user);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full" />
        <div>
          <div className="font-bold">{currentUser.name}</div>
          <div className="text-sm text-gray-500">@{currentUser.username}</div>
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
          {users.map((user) => (
            <button
              key={user.username}
              onClick={() => handleSelect(user)}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
              disabled={user.username === currentUser.username}
            >
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
              <span>{user.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserSelector;
