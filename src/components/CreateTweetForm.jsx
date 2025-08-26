import React, { useState, useRef } from 'react';
import { FaImage } from 'react-icons/fa';

const CreateTweetForm = ({ onCreateTweet, currentUser }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const maxChars = 280;
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim() || image) {
      onCreateTweet(content, image);
      setContent('');
      setImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="p-4 border-b border-gray-200 flex space-x-4">
      <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-full" />
      <form onSubmit={handleSubmit} className="flex-1">
        <textarea
          className="w-full p-2 border-gray-300 rounded-lg focus:outline-none focus:ring-0 resize-none"
          placeholder="¿Qué está pasando?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        {image && (
          <div className="mt-2">
            <img src={image} alt="Previsualización" className="max-h-60 rounded-lg" />
          </div>
        )}

        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center space-x-2">
            <button type="button" onClick={() => fileInputRef.current.click()} className="text-blue-500 hover:text-blue-700">
              <FaImage size={20} />
            </button>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
            <span className={`text-sm ${content.length > maxChars ? 'text-red-500' : 'text-gray-500'}`}>
              {content.length} / {maxChars}
            </span>
          </div>
          <button 
            type="submit" 
            className="bg-blue-500 text-white px-4 py-2 rounded-full disabled:bg-blue-300"
            disabled={(!content.trim() && !image) || content.length > maxChars}
          >
            Twittear
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTweetForm;
