'use client';

export default function FilterError({ error }) {
    return (
        <div id="error">
            <h2>An error occured while loading the news.</h2>
            <p>{error.message}</p>
        </div>



    )
}