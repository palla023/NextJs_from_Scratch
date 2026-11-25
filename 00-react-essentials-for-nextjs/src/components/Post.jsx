import { Link } from 'react-router-dom';

import classes from './Post.module.css';

function Post({ id, author, body }) {
  return (
    <li className={classes.post}>
      <Link className={classes.link} to={`/posts/${id}`}>
        <p className={classes.author}>{author}</p>
        <p className={classes.text}>{body}</p>
      </Link>
    </li>
  );
}

export default Post;
