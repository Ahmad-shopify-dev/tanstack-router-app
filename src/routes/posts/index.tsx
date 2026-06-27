import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/posts/')({
  component: RouteComponent,
});

function RouteComponent() {

  const [posts, setPosts] = useState(null);

  useEffect(() => {
    (async(url) => {
      const postRequest = await fetch(url);
      const postResponse = await postRequest.json();
      setPosts(postResponse);
    })("https://jsonplaceholder.typicode.com/posts")
  }, [])

  return (
    <>
      {
        posts ? (
          <div>
            {
              posts.map(post => (
                <div key={post.id} style={{backgroundColor: "#eee", borderRadius: "20px", marginBottom: "1rem", padding: "20px"}}>
                  <Link to='/posts/$postId' params={{postId: post.id}}>
                    <h1>ID: {post.id}</h1>
                    <h2>Title: {post.title}</h2>
                    <p>Body: {post.body}</p>
                  </Link>
                </div>
              ))
            }
          </div>
        ): (
          <p>Loading...</p>
        )
      }
    </>
  )
}



