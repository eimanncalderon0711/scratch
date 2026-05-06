import React from 'react'
import PostItem from './PostItem'

const Posts = ({ posts }) => {
  return (
    <div className='bg-base-100 flex-1 h-full'>
      <div className='max-w-4xl m-auto'>
        <h1 className='text-2xl font-bold text-center py-4 text-white'>Feeds</h1>
        <div>
          {posts.map((post) => (
            <PostItem
              key={post.id}
              title={post.title}
              content={post.content}
              author={post.author}
              likes={post.total_likes}
              comments={post.comments}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Posts