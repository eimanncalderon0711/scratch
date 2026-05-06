import React from 'react'
import { Navigate } from 'react-router';
import Posts from '../components/Posts';
import axios from 'axios';
import usePostsSocket from '../hooks/usePostSockets';

const Dashboard = () => {
  const [posts, setPosts] = React.useState([]);
  const token = localStorage.getItem('token');
  
  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/posts', {
        headers: {
          'Authorization': `Token ${token}`
        }
      });
      const data = await response.data;
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };


  React.useEffect(() => {
    if (token) {
      fetchPosts();
    }
  }, [token]);

  usePostsSocket((newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  });

  return (
    <div className='flex flex-1 justify-center items-center'>
      <Posts posts={posts}/>
    </div>
  )
}

export default Dashboard