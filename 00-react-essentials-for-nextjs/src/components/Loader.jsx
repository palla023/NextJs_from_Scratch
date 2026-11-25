import classes from './Loader.module.css';

function Loader() {
  return (
    <div className={classes.fallback}>
      <div className={classes.spinner} aria-hidden="true" />
      <p>Loading posts...</p>
    </div>
  );
}

export default Loader;
