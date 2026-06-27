import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/posts/$postId')({
  component: RouteComponent,
  // YOU CAN GET THE ID THIS WAY TO DEAL WITH
  loader: ({params}) => fetchPostById(params.postId),
})

function RouteComponent() {
  // YOU CAN GET THE ID THIS WAY
  // const { postId } = Route.useParams();
  const loaderData = Route.useLoaderData();

  return (
    <>
      {
        loaderData && <div>{JSON.stringify(loaderData)}</div>
      }
    </>
  )
}


async function fetchPostById(id) {
  const singlePost = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await singlePost.json();
  return post;
}