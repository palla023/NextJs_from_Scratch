import React from 'react'

const BlogDetailPage = ({params}) => {
  return (
    <main>
        <p className='text-2xl font-bold'>Blog Detail Page</p>
    <p className='text-2xl font-bold'>{params.slug}</p>
    </main>
  )
}

export default BlogDetailPage