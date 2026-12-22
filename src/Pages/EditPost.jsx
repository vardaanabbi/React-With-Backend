import React, { useState } from 'react'
import { conatiner , Postform } from '../components'
import service from '../appwriteServices/conf'
import { useNavigate, useParams } from 'react-router-dom'

function EditPost() {
  const [post , setPosts] = useState([]) 
  const {slug} = useParams() 
  const navigate = useNavigate() 

  useEffect(() => {
    if(slug)
    {
        service.getPost(slug).then((post) => {
            if(post) 
            {
                setPosts(post)
            }
        })
    }

    else
    {
        navigate('/') 
    }
  } , [slug , navigate])
  
    return post ? ( <div className='py-8'>
        <conatiner>
            <Postform post = {post}></Postform>
        </conatiner>
    </div>
    ) : null
}

export default EditPost