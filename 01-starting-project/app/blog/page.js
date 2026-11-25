import Link from 'next/link'
import React from 'react'

const BlogPage = () => {
  return (
    <main>
        <p className='text-2xl font-bold'>
        <Link href="/blog/1">Blog-1</Link>
        </p>
        <p className='text-2xl font-bold'>
        <Link href="/blog/2">Blog-2</Link>
        </p>
        
    </main>
  )
}

export default BlogPage