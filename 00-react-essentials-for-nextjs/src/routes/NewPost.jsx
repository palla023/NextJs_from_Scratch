import { Form, redirect, useNavigate } from 'react-router-dom';

import classes from './NewPost.module.css';
import Modal from '../components/Modal';

function NewPost() {

  const navigate = useNavigate();


  function cancelHandler() {
    navigate('/');
  }

  return (
    <Modal>
      <Form className={classes.form} method='post' >
        <p>
          <label htmlFor="body">Text</label>
          <textarea id="body" required rows={3} name='body' />
        </p>
        <p>
          <label htmlFor="name">Your name</label>
          <input
            type="text"
            id="name"
            required    
            name='author'
          />
        </p>
        <p className={classes.actions}>
          <button type="button" onClick={cancelHandler}>
            Cancel
          </button>
          <button>Submit</button>
        </p>
      </Form>
    </Modal>
  );
}

export default NewPost;

export async function action({ request }) {
  const formData = await request.formData();
  //const postData = Object.fromEntries(formData);
  const postData = {
    body: formData.get('body'),
    author: formData.get('author'),
  };
  const response = await fetch('http://localhost:8080/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const resData = await response.json();
  console.log(resData);
  return redirect ('/');
} 