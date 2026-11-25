import { useLoaderData } from 'react-router-dom';

import Modal from '../components/Modal';
import classes from './PostDetails.module.css';

function PostDetails() {
  const post = useLoaderData();

  return (
    <Modal>
      <article className={classes.details}>
        <h1>{post.author}</h1>
        <p className={classes.body}>{post.body}</p>
      </article>
    </Modal>
  );
}

export default PostDetails;

export async function loader({ params }) {
  const response = await fetch(`http://localhost:8080/posts/${params.id}`);

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: 'Could not fetch post details.' }),
      { status: 500 }
    );
  }

  const resData = await response.json();
  return resData.post;
}
