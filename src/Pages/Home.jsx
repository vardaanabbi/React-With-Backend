import React, { useEffect, useState } from 'react'
import service from '../appwriteServices/conf'
import { conatiner , PostCard } from '../components'

function Home() {
    const [posts , setPosts] = useState([]) 

    useEffect(() => {
        service.getPosts().then((posts) => {
            if(posts)
            {
                setPosts(posts.documents)
            }
        })
    } , [])


  if(posts.length() === 0)
  {
    return  (
            <div className="w-full py-8 mt-4 text-center">
                <conatiner>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold hover:text-gray-500">
                                Login to read posts
                            </h1>
                        </div>
                    </div>
                </conatiner>
            </div>
        )
  }
   return (
        <div className='w-full py-8'>
            <conatiner>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </conatiner>
        </div>
    )
}

export default Home