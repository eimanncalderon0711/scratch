import React from "react";

const PostItem = ({ title, content, author, likes, comments }) => {
  return (
    <div className="bg-base-200 p-4 rounded-lg shadow-md mb-4">
      <h2 className="text-lg text-white font-semibold mb-2">{title}</h2>
      <p className="text-gray-300 mb-2">
        {content.length > 100 ? content.substring(0, 100) + "..." : content}
      </p>
      <div className="flex items-center gap-4 text-sm text-gray-400">
        <span>Author: {author}</span>
        <span>Likes: {likes}</span>
        <span>Comments: {comments}</span>
      </div>
    </div>
  );
};

export default PostItem;
