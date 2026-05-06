import { useEffect, useState } from "react";

export default function usePostsSocket(onNewPost) {
  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8000/ws/posts/");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "post_created") {
        onNewPost(data.post);
        console.log(data.post)
      }
    };

    return () => socket.close();
  }, []);
}